// src/screens/LoginScreenimport { useAppleSignIn } from "@/hooks/login/useAppleSignIn";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Import our awesome animation components
import AnimatedGradientBackground from "@/components/animations/AnimatedGradientBackground";
import BouncyButton from "@/components/animations/BouncyButton";
import FadeSlideIn from "@/components/animations/FadeSlideIn";
import FloatingParticles from "@/components/animations/FloatingParticles";
import LottieBackground from "@/components/animations/LottieBackground";
import PulsingGlowEffects from "@/components/animations/PulsingGlowEffects";

import DancingPeopleIcon from "@/components/assets/icons/dancing-people.svg";
import AppleSignInIcon from "@/components/assets/icons/social-apple.svg";
import GoogleSignInIcon from "@/components/assets/icons/social-google.svg";
import { Paths } from "@/data/paths";
import { useAppleSignIn } from "@/hooks/login/useAppleSignIn";
import { useGoogleSignIn } from "@/hooks/login/useGoogleSignIn";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";

export default function LoginScreen() {
  const { loading, error, user, signIn } = useGoogleSignIn();
  const {
    loading: appleLoading,
    error: appleError,
    signIn: appleSignIn,
    isAvailable: appleIsAvailable,
  } = useAppleSignIn();
  const insets = useSafeAreaInsets();
  const navigation = useRouter();

  const [checking, setChecking] = useState(true);

  // Usage in your useEffect:
  useEffect(() => {
    async function checkToken() {
      // console.log("read login");
      const token = await SecureStore.getItemAsync("token");
      // console.log("read token", token);
      if (token || user) {
        // console.log("navigate to home");

        navigation.push(Paths.Home);
      } else {
        setChecking(false);
      }
    }
    checkToken();
  }, [navigation, user]);

  if (checking || loading || appleLoading) {
    return (
      <Box className="flex-1 items-center justify-center bg-app-backgroundColor">
        <ActivityIndicator size="large" color="#555555" />
      </Box>
    );
  }

  return (
    <AnimatedGradientBackground>
      <Box className="flex-1" style={styles.container}>
        {/* Floating particles effect */}
        <FloatingParticles />

        {/* Pulsing glow effects */}
        <PulsingGlowEffects />

        {/* Lottie background animation */}
        <LottieBackground />

        <Box
          className="flex-1 px-4 z-10"
          style={{ paddingTop: insets.top + 100 }}
        >
          <Box className="items-center justify-center mt-40">
            <FadeSlideIn delay={500} duration={1200} slideDistance={60}>
              <Text size="4xl" bold className="mb-4 text-center text-white">
                Welcome to FieldFlicks!
              </Text>
            </FadeSlideIn>

            <FadeSlideIn delay={100} duration={1000} slideDistance={40}>
              <Text
                size="lg"
                className="mb-8 text-center text-app-secondaryColor"
              >
                Sign in to continue
              </Text>
            </FadeSlideIn>
            <Box className="space-y-4">
              <BouncyButton delay={1200}>
                <TouchableOpacity
                  className="bg-white px-6 py-4 rounded-full shadow-lg"
                  onPress={signIn}
                  style={styles.signInButton}
                >
                  <HStack className="items-center space-x-3">
                    <GoogleSignInIcon width={24} height={24} fill="#B6FC00" />
                    <Text size="lg" bold className="text-black">
                      Sign in with Google
                    </Text>
                  </HStack>
                </TouchableOpacity>
              </BouncyButton>

              {/* <AppleAuthentication.AppleAuthenticationButton
                buttonType={
                  AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN
                }
                buttonStyle={
                  AppleAuthentication.AppleAuthenticationButtonStyle.BLACK
                }
                cornerRadius={5}
                style={styles.button}
                onPress={async () => {
                  try {
                    console.log("testing if apple signing is availble", await AppleAuthentication.isAvailableAsync())
                    console.log("Attempting Apple Sign-In...");
                    const credential = await AppleAuthentication.signInAsync();
                    console.log(
                      "Apple Sign-In successful, credential:",
                      credential
                    );
                    // signed in
                  } catch (e: any) {
                    if (e.code === "ERR_REQUEST_CANCELED") {
                      console.log("Apple Sign-In cancelled by user.", e);
                    } else {
                      // handle other errors
                      console.log('error during Apple Sign-In:', e);
                    }
                  }
                }}
              /> */}
              {false && (
                <BouncyButton delay={1400}>
                  <TouchableOpacity
                    className="mt-5 bg-black px-6 py-4 rounded-full shadow-lg border border-white"
                    onPress={appleSignIn}
                    style={styles.appleSignInButton}
                  >
                    <HStack className="items-center space-x-3">
                      <AppleSignInIcon width={24} height={24} fill="#FFFFFF" />
                      <Text size="lg" bold className="text-white">
                        Sign in with Apple
                      </Text>
                    </HStack>
                  </TouchableOpacity>
                </BouncyButton>
              )}
            </Box>
          </Box>

          {(error || appleError) && (
            <FadeSlideIn delay={1500} slideDistance={20}>
              <View className="mt-4">
                <Text className="text-red-500">
                  {error?.message || appleError?.message}
                </Text>
              </View>
            </FadeSlideIn>
          )}
        </Box>

        {/* absolutely positioned bottom icon with animation */}
        <FadeSlideIn
          delay={1000}
          direction="up"
          slideDistance={30}
          style={[styles.bottomIconContainer, { bottom: insets.bottom + 20 }]}
        >
          <DancingPeopleIcon />
        </FadeSlideIn>
      </Box>
    </AnimatedGradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  signInButton: {
    shadowColor: "#B6FC00",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  appleSignInButton: {
    shadowColor: "#FFFFFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  bottomIconContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },
  button: {
    width: 200,
    height: 44,
  },
});
