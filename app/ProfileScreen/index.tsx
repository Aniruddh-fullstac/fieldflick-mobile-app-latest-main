import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useCustomModal } from "@/hooks/useCustomModal";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity
} from "react-native";

import WidgetNavigationBar from "@/components/screens/home/components/widgetbar";
import HelpLink from "@/components/screens/profile/components/HelpLink";
import ProfileAvatar from "@/components/screens/profile/components/ProfileAvatar";
import ProfileField from "@/components/screens/profile/components/ProfileField";
import ProfileHeader from "@/components/screens/profile/components/ProfileHeader";
import SaveButton from "@/components/screens/profile/components/SaveButton";
import { useAppleSignIn } from "@/hooks/login/useAppleSignIn";
import { useGoogleSignIn } from "@/hooks/login/useGoogleSignIn";
import axiosInstance from "@/utils/axiosInstance";
import * as SecureStore from "expo-secure-store";
import { jwtDecode } from "jwt-decode";
import { useSafeAreaInsets } from "react-native-safe-area-context";

async function getToken(): Promise<string | null> {
  return await SecureStore.getItemAsync("token");
}

export default function ProfileScreen() {
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [mobileNumberError, setMobileNumberError] = useState("");
  const { signOut: googleSignOut } = useGoogleSignIn();
  const { signOut: appleSignOut } = useAppleSignIn();
  const { showSuccess, ModalComponent } = useCustomModal();

  // Combined logout function that tries both Google and Apple sign out
  const handleLogout = async () => {
    try {
      // Try Google sign out first (works for both Google users and general logout)
      await googleSignOut();
    } catch (error) {
      console.log("Google sign out failed, trying Apple sign out:", error);
      try {
        // If Google fails, try Apple sign out
        await appleSignOut();
      } catch (appleError) {
        console.log("Apple sign out also failed:", appleError);
        // Even if both fail, we should still clear local data and navigate
        // This is handled in the individual signOut functions
      }
    }
  };
  const [email, setEmail] = useState("");
  const [isDirty, setIsDirty] = useState(false);
  const [token, setToken] = useState<string | undefined>("");
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const insets = useSafeAreaInsets();
  const [initialData, setInitialData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
  });

  useEffect(() => {
    const isNowDirty =
      fullName !== initialData.fullName ||
      mobileNumber !== initialData.mobileNumber ||
      email !== initialData.email;

    setIsDirty(isNowDirty);
  }, [fullName, mobileNumber, email, initialData]);

  useEffect(() => {
    const fetchUserData = async () => {
      const tokenNew = await getToken();
      setToken(tokenNew);

      if (!tokenNew) {
        console.log("🚫 No token found in MMKV");
        return;
      }

      const user: any = jwtDecode(tokenNew);
      console.log("🔓 Decoded user:", user?.user_id);

      try {
        const response = await axiosInstance.get(`/users/${user?.user_id}`);
        const data = response.data.data;

        setFullName(data.name || "");
        setMobileNumber(data.phone_number || "");
        setImageUrl(data.profile_image_path || undefined);
        setEmail(data.email || "");

        setInitialData({
          fullName: data.name || "",
          mobileNumber: data.phone_number || "",
          email: data.email || "",
        });
      } catch (error: any) {
        console.error("❌ Error fetching user data:", error.message);
        // 401 is handled globally in axiosInstance
      }
    };

    fetchUserData();
  }, []);

  const onSave = async () => {
    const isValidIndianNumber = (number: string) => {
      return /^(\+91)?[6-9]\d{9}$/.test(number);
    };
    if (!isValidIndianNumber(mobileNumber)) {
      setMobileNumberError("Please enter a valid mobile number.");
      return;
    } else {
      setMobileNumberError("");
    }

    setIsDirty(false);

    try {
      const response = await axiosInstance.patch("/users", {
        name: fullName,
        phone_number: mobileNumber,
      });

      console.log("✅ Profile updated successfully:", response.data);
      showSuccess("Success", "Your profile has been updated!");
    } catch (error: any) {
      console.error("❌ Error updating profile:", error.message);
      // Error alert optional
    }
  };

  return (
    <Box
      className="flex-1 bg-app-backgroundColor"
      style={{ backgroundColor: "#0C0C11" }}
    >
      <ProfileHeader />
      <Text size="2xl" bold className="px-4 mt-5 mb-6 text-white">
        Profile Details
      </Text>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.contentContainer}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <VStack className="px-4" space="3xl">
            <ProfileAvatar
              fullName={fullName}
              email={email}
              imageUrl={imageUrl}
            />
            <ProfileField
              label="Full Name"
              value={fullName}
              onChange={setFullName}
              placeholder="Enter your full name"
            />
            <ProfileField
              label="Mobile Number"
              value={mobileNumber}
              onChange={setMobileNumber}
              placeholder="Enter your mobile number"
              keyboardType="phone-pad"
              error={mobileNumberError}
            />

            <ProfileField
              label="Email ID"
              value={email}
              onChange={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
            />
            <HelpLink />
            <SaveButton isDirty={isDirty} onSave={onSave} />
            
            {/* Logout Button */}
            <TouchableOpacity 
              onPress={handleLogout}
              className="mb-1"
            >
              <Box className="bg-red-600 py-4 px-6 rounded-xl items-center">
                <Text size="lg" className="text-white font-bold">
                  Logout
                </Text>
              </Box>
            </TouchableOpacity>
          </VStack>
        </ScrollView>
      </KeyboardAvoidingView>
      <Box
        className="w-full px-2 bg-app-backgroundColor"
        style={{ paddingBottom: insets.bottom + 20 }}
      >
        <WidgetNavigationBar />
      </Box>
      
      {/* Custom Modal */}
      <ModalComponent />
    </Box>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "flex-start",
    backgroundColor: "#0C0C11",
    paddingBottom: 16,
  },
});
