// src/screens/recording/hooks/useCountdown.ts
import { CustomModal } from "@/components/ui/CustomModal";
import {
  RECORDING_CAMERA_ID,
  RECORDING_KEY,
  TIME_GROUNDLOCATION,
  TIME_LEFT_KEY,
  TIME_TURF_NAME,
  TURF_ID,
} from "@/data/constants";
import { Paths } from "@/data/paths";
import axiosInstance from "@/utils/axiosInstance";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { jwtDecode } from "jwt-decode";
import { useCallback, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";

type DecodedToken = { user_id?: string };

async function getToken(): Promise<string | null> {
  return await SecureStore.getItemAsync("token");
}

export function useCountdown(initialSeconds: number, turfId: string, cameraId?: string | string[]) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout>(undefined);
  const recordingIdRef = useRef<string>(undefined);
  const [userId, setUserId] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [showStop, setShowStop] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    type: 'info' as 'info' | 'success' | 'error' | 'loading',
    title: '',
    message: '',
  });

  const navigation = useRouter();

  // Helper function to show custom modal
  const showModal = (type: 'info' | 'success' | 'error' | 'loading', title: string, message: string) => {
    setModalConfig({ type, title, message });
    setModalVisible(true);
  };

  const hideModal = () => {
    setModalVisible(false);
  };

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const tokenNew = await getToken();
        setToken(tokenNew);
        if (tokenNew) {
          const decoded = jwtDecode<DecodedToken>(tokenNew);
          setUserId(decoded.user_id);
        }
      } catch (err) {
        console.error("Error decoding token:", err);
      }
    };

    fetchToken();
  }, []);

  useEffect(() => {
    setTimeLeft(initialSeconds);
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = undefined;
    }
  }, [initialSeconds]);

  const start = useCallback(async () => {
    try {
      const tokenNew = await getToken();
      setToken(tokenNew);

      const decoded = jwtDecode<DecodedToken>(tokenNew);
      const userId = decoded.user_id;
      setUserId(userId);
      const actualCameraId = Array.isArray(cameraId) ? cameraId[0] : cameraId || "27ce1af1-721a-421c-9223-3ddeda95f315";

      const payload = {
        userId,
        cameraId: actualCameraId,
        metadata: {},
        turfId,
      };

      console.log("📤 POST /recording/start API Called !!!!!", payload);
      console.log("🎥 Using cameraId from QR code:", actualCameraId);

      const resp = await axiosInstance.post("/recording/start", payload);
      console.log("✅ start response", resp.status, resp.data);

      const newId = resp.data?.data?.id;
      if (!newId) {
        throw new Error("No `data.id` in response");
      }

      recordingIdRef.current = newId;
      setTimeLeft(initialSeconds);
      setIsRunning(true);

      const nowIso = new Date().toISOString();
      await SecureStore.setItemAsync(
        RECORDING_KEY,
        JSON.stringify({ dateTime: nowIso })
      );
      const newTimeLeft = timeLeft / 60;
      await SecureStore.setItemAsync(TIME_LEFT_KEY, newTimeLeft.toString());
      await SecureStore.setItemAsync(RECORDING_CAMERA_ID, newId.toString());
      await SecureStore.setItemAsync(TURF_ID, turfId.toString());
    } catch (err: any) {
      console.error("❌ start() error:", err.response?.data || err.message);

      const status = err.response?.status;
      if (status === 409) {
        showModal(
          "error",
          "Recording in Progress",
          err.response?.data?.message ||
            "Please stop the current recording before starting a new one."
        );
      } else {
        showModal("error", "Start failed", err.response?.data?.message || err.message);
      }
    }
  }, [initialSeconds, turfId, cameraId]);

  const restoreTimer = async () => {
    const rawStart = await SecureStore.getItemAsync(RECORDING_KEY);
    const rawTimeLeft = await SecureStore.getItemAsync(TIME_LEFT_KEY);
    const cameraID = await SecureStore.getItemAsync(RECORDING_CAMERA_ID);
    const turfID = await SecureStore.getItemAsync(TURF_ID);

    recordingIdRef.current = cameraID;
    setTimeLeft(initialSeconds);
    setIsRunning(true);
  };
  const isStoppingRef = useRef(false);
  const stop = useCallback(async () => {
    if (isStoppingRef.current) {
      console.warn("Already stopping, skipping...");
      return;
    }
    isStoppingRef.current = true;

    const id = recordingIdRef.current;
    setShowStop(false);
    setLoading(true);

    if (!id) {
      console.warn("stop() called before start()");
      isStoppingRef.current = false;
      return;
    }

    setIsRunning(false);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = undefined;
    }

    setTimeLeft(initialSeconds);

    try {
      console.log("PUT /recording/stop", { recordingId: id });

      await axiosInstance.put(`/recording/stop/${id}`, { recordingId: id });

      showModal(
        "success",
        "Recording Stopped",
        "Your recording has been successfully stopped. You would be able to view it in your recordings list in a few minutes."
      );

      console.log("recording stopped!");

      await Promise.all([
        SecureStore.deleteItemAsync(RECORDING_KEY),
        SecureStore.deleteItemAsync(TIME_LEFT_KEY),
        SecureStore.deleteItemAsync(TIME_TURF_NAME),
        SecureStore.deleteItemAsync(TIME_GROUNDLOCATION),
        SecureStore.deleteItemAsync(RECORDING_CAMERA_ID),
        SecureStore.deleteItemAsync(TURF_ID),
      ]);
      setLoading(false);
      
      // Delay navigation to allow user to see the success modal
      setTimeout(() => {
        navigation.push(Paths.Home);
      }, 2000);
    } catch (err: any) {
      console.error("❌ stop() error:", err.response?.data || err.message);
      showModal("error", "Stop failed", err.response?.data?.message || err.message);
    } finally {
      isStoppingRef.current = false; // Allow retry if needed
      setLoading(false);
    }
  }, [initialSeconds, navigation]);
  //   useEffect(() => {
  //   if (!isRunning) return;

  //   intervalRef.current = setInterval(() => {
  //     setTimeLeft((prevTimeLeft) => {
  //       const newTimeLeft = prevTimeLeft - 1;
  //       const newtimeLeftLocal = newTimeLeft / 60;
  //       // Save to SecureStore asynchronously
  //       SecureStore.setItemAsync(TIME_LEFT_KEY, newtimeLeftLocal.toString());

  //       return newTimeLeft;
  //     });
  //   }, 1000);

  //   return () => {
  //     if (intervalRef.current) {
  //       clearInterval(intervalRef.current);
  //     }
  //   };
  // }, [isRunning]);

  useEffect(() => {
    if (!isRunning) return;

    const runTimer = async () => {
      const now = Date.now();
      const endTime = now + timeLeft * 1000;

      await SecureStore.setItemAsync("end_time", endTime.toString());

      intervalRef.current = setInterval(async () => {
        const current = Date.now();
        const remaining = Math.floor((endTime - current) / 1000);
        if (remaining <= 0) {
          clearInterval(intervalRef.current!);
          setTimeLeft(0);
          setIsRunning(false);
          await emptyALLlocalStorage();
          stop();
        } else {
          setTimeLeft(remaining);
        }
      }, 1000);
    };

    runTimer();

    return () => clearInterval(intervalRef.current!);
  }, [isRunning]);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      async (nextState) => {
        console.log("nextState ", nextState);
        if (nextState === "active") {
          const endTimeStr = await SecureStore.getItemAsync("end_time");
          if (endTimeStr) {
            const endTime = parseInt(endTimeStr, 10);
            const now = Date.now();
            const newTimeLeft = Math.max(0, Math.floor((endTime - now) / 1000));

            setTimeLeft(newTimeLeft);
            console.log("newTimeLeft ", newTimeLeft);
            if (newTimeLeft > 0) {
              setIsRunning(true);
            } else {
              setIsRunning(false);
              await emptyALLlocalStorage();
              stop();
            }
          }
        }
      }
    );

    return () => subscription.remove();
  }, []);

  const emptyALLlocalStorage = async () => {
    await SecureStore.deleteItemAsync("end_time");
    await SecureStore.deleteItemAsync(RECORDING_KEY);
    await SecureStore.deleteItemAsync(TIME_LEFT_KEY);
    await SecureStore.deleteItemAsync(TIME_TURF_NAME);
    await SecureStore.deleteItemAsync(TIME_GROUNDLOCATION);
    await SecureStore.deleteItemAsync(RECORDING_CAMERA_ID);
    await SecureStore.deleteItemAsync(TURF_ID);
  };

  return {
    timeLeft,
    isRunning,
    start,
    stop,
    restoreTimer,
    showStop,
    loading,
    setShowStop,
    // Modal props
    modalVisible,
    modalConfig,
    hideModal,
    // Modal component for easy integration
    ModalComponent: () => (
      <CustomModal
        visible={modalVisible}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
        onClose={hideModal}
      />
    ),
  };
}
