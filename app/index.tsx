import { Clickable, CText } from "@/components/atoms";
import SafeScreen from "@/components/tmplts/SafeScreen";
import { Paths } from "@/data/paths";
import { useTheme } from "@/theme";
import FieldFlicksLogo from "@/theme/assets/images/fieldflicks-logo.svg";

import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from "react-native-reanimated";
function Startup() {
  const { layout } = useTheme();
  const { height: screenHeight } = Dimensions.get("window");
  const router = useRouter();
  // Existing shared values
  const [initialScale, targetScale] = [0.5, 1];
  const scale = useSharedValue(initialScale);
  const transition = useSharedValue(0);
  const opacity = useSharedValue(0);
  const secondImageOpacity = useSharedValue(0);

  // New shared values for background images
  const topBgScale = useSharedValue(0.1);
  const bottomBgScale = useSharedValue(0.1);
  const topBgOpacity = useSharedValue(0);
  const bottomBgOpacity = useSharedValue(0);
  const topTranslateY = useSharedValue((-screenHeight * 1.2) / 2);
  const bottomTranslateY = useSharedValue((screenHeight * 1.2) / 2);

  // Button shared value
  const buttonOpacity = useSharedValue(0);

  useEffect(() => {
    SplashScreen.hideAsync();

    const startAnimation = () => {
      // First logo animations
      opacity.value = withTiming(1, { duration: 500 });
      scale.value = withSequence(
        withTiming(targetScale, { duration: 500 }),
        withTiming(targetScale, { duration: 200 }),
        withTiming(targetScale * 0.8, { duration: 500 })
      );
      transition.value = withSequence(
        withTiming(0, { duration: 700 }),
        withTiming(-50, { duration: 500 })
      );

      // Second logo animation
      secondImageOpacity.value = withDelay(
        1200,
        withTiming(1, { duration: 500 }, (finished) => {
          if (finished) {
            // Start background images animation
            topBgOpacity.value = withTiming(1, { duration: 300 });
            bottomBgOpacity.value = withTiming(1, { duration: 300 });

            // Animate scale and position
            topBgScale.value = withTiming(1, { duration: 800 }, (finished) => {
              if (finished) {
                buttonOpacity.value = withTiming(1, { duration: 100 });
              }
            });
            bottomBgScale.value = withTiming(1, { duration: 800 });
            topTranslateY.value = withTiming(0, { duration: 800 });
            bottomTranslateY.value = withTiming(0, { duration: 800 });
          }
        })
      );
    };

    startAnimation();
  }, []);

  // Existing animation styles
  const firstImageAnimationStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }, { translateY: transition.value }],
  }));

  const secondImageAnimationStyle = useAnimatedStyle(() => ({
    opacity: secondImageOpacity.value,
  }));

  // Updated animation styles for background images
  const topBgAnimationStyle = useAnimatedStyle(() => ({
    opacity: topBgOpacity.value,
    transform: [
      { scaleY: topBgScale.value },
      { translateY: topTranslateY.value },
    ],
  }));

  const bottomBgAnimationStyle = useAnimatedStyle(() => ({
    opacity: bottomBgOpacity.value,
    transform: [
      { scaleY: bottomBgScale.value },
      { translateY: bottomTranslateY.value },
    ],
  }));

  // Button animation style
  const buttonAnimationStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
  }));

  const navigateToHome = async () => {
    const token = await SecureStore.getItemAsync("token");
    console.log(token);
    if (token) {
      router.push(Paths.Home);
    } else {
      // router.push(Paths.Home);
      router.push(Paths.LoginScreen);
    }
  };
  const { width, height } = Dimensions.get("window");

  // Define responsive sizes
  const calculatedWidth = width * 0.92; // ~92% of screen width
  const baseHeight = height * 0.065; // Adjust as per your design

  const styles = StyleSheet.create({
    container: {
      height: baseHeight,
      width: calculatedWidth,
      borderRadius: 10,
      justifyContent: "center",
      alignItems: "center",
      shadowColor: "#9BEEAD",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      backgroundColor: "#55DB26",
      marginTop: height * 0.03, // ~3% vertical spacing
    },
    btn: {
      color: "#181A27",
      fontSize: width * 0.05, // ~5% of screen width for font size
    },
  });
  return (
    <SafeScreen>
      {/* Background Images */}
      <Animated.Image
        source={require("@/theme/assets/images/splashTop.png")}
        style={[
          {
            position: "absolute",
            top: 0,
            width: "100%",
            height: screenHeight / 2,
            resizeMode: "cover",
          },
          topBgAnimationStyle,
        ]}
      />

      <Animated.Image
        source={require("@/theme/assets/images/splashBottom.png")}
        style={[
          {
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: screenHeight / 2,
            resizeMode: "cover",
          },
          bottomBgAnimationStyle,
        ]}
      />

      {/* Main Content */}
      <View
        style={[
          layout.flex_1,
          layout.col,
          layout.itemsCenter,
          layout.justifyCenter,
        ]}
      >
        {/* <Animated.Image
          source={require('@/theme/assets/images/fieldflicks-logo.png')}
          style={[
            { height: 200, width: 200, resizeMode: 'contain' },
            firstImageAnimationStyle,
          ]}
        /> */}

        <Animated.View
          entering={FadeIn}
          style={[
            {
              height: 200,
              width: 200,
              alignItems: "center",
              justifyContent: "center",
            },
            firstImageAnimationStyle,
          ]}
        >
          <FieldFlicksLogo width="100%" height="100%" />
        </Animated.View>

        <Animated.Image
          source={require("@/theme/assets/images/feildflicks-appnane.png")}
          style={[
            {
              height: 50,
              resizeMode: "contain",
              marginTop: -75,
            },
            secondImageAnimationStyle,
          ]}
        />

        {/* Button */}
        <Animated.View style={[buttonAnimationStyle]}>
          <Clickable
            style={[styles.container]}
            onPress={() => navigateToHome()}
          >
            <CText style={[styles.btn]}> Let's Get Started</CText>
          </Clickable>
        </Animated.View>
      </View>
    </SafeScreen>
  );
}

export default Startup;
