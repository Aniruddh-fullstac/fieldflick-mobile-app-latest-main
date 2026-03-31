import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import {
  TIME_GROUNDLOCATION,
  TIME_TOTAL,
  TIME_TURF_NAME
} from "@/data/constants";
import { useResponsiveDesign } from "@/hooks/useResponsiveDesign";
import { useLocalSearchParams } from "expo-router";
import * as SecureStore from "expo-secure-store";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, BackHandler, ImageBackground, StyleSheet, View } from "react-native";
// import { BASE_URL } from "../constants";
import axiosInstance from "@/utils/axiosInstance";
import GroundPill from "../recording/components/RecordingComponents/GroundPill";
import StartStopButtons from "../recording/components/RecordingComponents/StartStopButtons";
import StopDialog from "../recording/components/RecordingComponents/StopDialogue";
import TimerCircle from "../recording/components/RecordingComponents/TimerCircle";
import RecordingHeader from "../recording/components/RecordingHeader";
import { useCountdown } from "../recording/hooks/useCountdown";



export default function MainRecordingScreen() {
  const { font } = useResponsiveDesign();
  const { ChoosenTimeInMinutes, Name, GroundLocation, Resume, remainingSeconds, turfId, cameraId } =
    useLocalSearchParams();
  const durationLabel = ChoosenTimeInMinutes;
  const turfName = Name;
  const turfLocation = GroundLocation;
  const [turfDetails, setTurfDetails] = useState({})

useEffect(() => {
  const fetchData = async () => {
    try {
      const resp = await axiosInstance.get(`/turfs/${turfId}`);
      console.log("📦 Turf details:", resp.data);

      setTurfDetails(resp.data);
      // Additional logic here if needed
    } catch (error: any) {
      // console.error("🚨 Error fetching data:", error.message);
      // 401 errors and token injection are handled globally
    }
  };

  if (turfId) {
    fetchData();
  }

  return () => {
    // Optional: Cleanup logic
  };
}, [turfId]);


  const totalSeconds = Resume
    ? ChoosenTimeInMinutes
    : (durationLabel ?? 0) * 60;
  const {
    timeLeft,
    isRunning,
    start,
    stop,
    restoreTimer,
    showStop,
    loading,
    setShowStop,
    ModalComponent,
  } = useCountdown(Resume?remainingSeconds:totalSeconds, turfId, cameraId); // Pass cameraId from QR code

  useEffect(() => {
    if (!isRunning) return; // ✅ Do nothing if not running

    const backAction = () => {
      return true; // ✅ Disable back button when running
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove(); // ✅ Clean up when isRunning becomes false
  }, [isRunning]); // ✅ Watch for changes to isRunning


  useEffect(() => {
    if (Resume) {
      restoreTimer();
    }
  }, []);


  const handleStart = async () => {
    await SecureStore.setItemAsync(
      TIME_GROUNDLOCATION,
      turfLocation.toString()
    );
    await SecureStore.setItemAsync(TIME_TURF_NAME, turfName.toString());
    await SecureStore.setItemAsync(TIME_TOTAL, durationLabel.toString());
    start();
  };

  const handleConfirmStop = async () => {
 
    stop();
  };

  return (
    <ImageBackground
      source={require("@/components/assets/images/background.png")}
      style={styles.background}
    >
      <Box className="flex-1">
        <Box className="flex-1 items-center justify-center">
          <VStack
            space="lg"
            className="w-[90%] h-[70%] bg-[#161824] rounded-2xl items-center"
          >
            <RecordingHeader
              handleConfirmStop={() => setShowStop(true)}
              isRunning={isRunning}
       
            />
            <VStack className="flex-1 items-center justify-center">
              <Text style={{ fontSize: font.xxl }} bold className="text-center mb-6 text-white px-6">
                {turfDetails?.data?.name || turfName}
              </Text>
              <Box className="items-center mb-4">
                <GroundPill groundNumber="1" />
              </Box>
              <Box className="items-center mb-6">
                <TimerCircle
                  timeLeft={timeLeft}
                  totalSeconds={totalSeconds}
                  isRunning={isRunning}
                />
              </Box>
              <Box className="w-full px-6">
                <StartStopButtons
                  isRunning={isRunning}
                  onStart={handleStart}
                  onRequestStop={() => setShowStop(true)}
                />
              </Box>
            </VStack>
          </VStack>
        </Box>
        <StopDialog
          visible={showStop}
          loading={loading}
          onConfirm={()=>handleConfirmStop()}
          onCancel={() => setShowStop(false)}
        />
      </Box>
          {loading && (
              <View
                style={{
                  ...StyleSheet.absoluteFillObject,
                  backgroundColor: "rgba(0, 0, 0, 0.6)",
                  justifyContent: "center",
                  alignItems: "center",
                  zIndex: 999,
                }}
              >
                <ActivityIndicator size="large" color="#00ff00" />
              </View>
            )}
      <ModalComponent />
    </ImageBackground>
  );
}

const styles = {
  background: { flex: 1 },
};
