import WidgetNavigationBar from "@/components/screens/home/components/widgetbar";
import TurfCard from "@/components/screens/home/sections//turfSection";
import { GameWidgets } from "@/components/screens/home/sections/gameWidgets";
import { Header } from "@/components/screens/home/sections/header";
import RecentRecordingsSection from "@/components/screens/home/sections/recentRecordings";
import { Box } from "@/components/ui/box";
import { registerPushNotifications } from "@/hooks/usePushNotifications";
import { useNavigationState } from "@react-navigation/native";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useEffect } from "react";
import { BackHandler, Dimensions, Platform, ScrollView } from "react-native";
import Animated, {
  Easing,
  FadeIn,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const routes = useNavigationState((state) => state.routes);
  const currentRoute = routes[routes.length - 1]?.name;
  const previousRoute = routes[routes.length - 2]?.name;
  
  // Screen dimensions
  const { width: screenWidth } = Dimensions.get('window');
  
  // Animation values for multiple small bubbles
  const bubble1 = useSharedValue(0);
  const bubble2 = useSharedValue(0);
  const bubble3 = useSharedValue(0);
  const bubble4 = useSharedValue(0);
  const bubble5 = useSharedValue(0);
  const bubble6 = useSharedValue(0);
  const bubble7 = useSharedValue(0);
  const bubble8 = useSharedValue(0);
  const pulse1 = useSharedValue(0);
  const pulse2 = useSharedValue(0);
  const pulse3 = useSharedValue(0);

  //   useEffect(() => {
  //   registerPushNotifications();
  // }, []);

  useEffect(() => {
    const askNotificationPermission = async () => {
      await registerPushNotifications();
    };

    askNotificationPermission();
  }, []);

  // Initialize background animations for multiple small bubbles
  useEffect(() => {
    // Bubble animations with varied timing and delays
    bubble1.value = withRepeat(
      withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    
    bubble2.value = withDelay(
      500,
      withRepeat(
        withTiming(1, { duration: 5500, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );
    
    bubble3.value = withDelay(
      1000,
      withRepeat(
        withTiming(1, { duration: 6000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );

    bubble4.value = withDelay(
      1500,
      withRepeat(
        withTiming(1, { duration: 4500, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );

    bubble5.value = withDelay(
      2000,
      withRepeat(
        withTiming(1, { duration: 7000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );

    bubble6.value = withDelay(
      2500,
      withRepeat(
        withTiming(1, { duration: 5000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );

    bubble7.value = withDelay(
      3000,
      withRepeat(
        withTiming(1, { duration: 6500, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );

    bubble8.value = withDelay(
      3500,
      withRepeat(
        withTiming(1, { duration: 5800, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );

    // Pulsing animations for extra effects
    pulse1.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    
    pulse2.value = withDelay(
      1000,
      withRepeat(
        withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );

    pulse3.value = withDelay(
      2000,
      withRepeat(
        withTiming(1, { duration: 3500, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );
  }, []);

  // Animated styles for small bubbles
  const bubbleStyle1 = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(bubble1.value, [0, 1], [-15, 15]) },
      { translateX: interpolate(bubble1.value, [0, 1], [-8, 8]) },
    ],
    opacity: interpolate(pulse1.value, [0, 1], [0.2, 0.4]),
  }));

  const bubbleStyle2 = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(bubble2.value, [0, 1], [12, -12]) },
      { translateX: interpolate(bubble2.value, [0, 1], [6, -6]) },
    ],
    opacity: interpolate(pulse2.value, [0, 1], [0.15, 0.35]),
  }));

  const bubbleStyle3 = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(bubble3.value, [0, 1], [-10, 20]) },
      { scale: interpolate(pulse1.value, [0, 1], [0.8, 1.2]) },
    ],
    opacity: interpolate(pulse3.value, [0, 1], [0.1, 0.3]),
  }));

  const bubbleStyle4 = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(bubble4.value, [0, 1], [8, -18]) },
      { translateX: interpolate(bubble4.value, [0, 1], [-5, 10]) },
    ],
    opacity: interpolate(pulse2.value, [0, 1], [0.2, 0.4]),
  }));

  const bubbleStyle5 = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(bubble5.value, [0, 1], [-12, 12]) },
      { rotate: `${interpolate(bubble5.value, [0, 1], [0, 180])}deg` },
    ],
    opacity: interpolate(pulse1.value, [0, 1], [0.1, 0.25]),
  }));

  const bubbleStyle6 = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(bubble6.value, [0, 1], [15, -8]) },
      { translateX: interpolate(bubble6.value, [0, 1], [7, -12]) },
    ],
    opacity: interpolate(pulse3.value, [0, 1], [0.15, 0.3]),
  }));

  const bubbleStyle7 = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(bubble7.value, [0, 1], [-20, 10]) },
      { scale: interpolate(pulse2.value, [0, 1], [0.9, 1.1]) },
    ],
    opacity: interpolate(pulse1.value, [0, 1], [0.1, 0.35]),
  }));

  const bubbleStyle8 = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(bubble8.value, [0, 1], [5, -15]) },
      { translateX: interpolate(bubble8.value, [0, 1], [-10, 5]) },
    ],
    opacity: interpolate(pulse3.value, [0, 1], [0.2, 0.4]),
  }));

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        console.log("Current:", currentRoute, "Next (if back):", previousRoute);

        if (
          previousRoute === "index" ||
          previousRoute === "MainRecordingScreen/index"
        ) {
          // ToastAndroid.show(
          //   'Cannot go back to that screen',
          //   ToastAndroid.SHORT
          // );
          return true; // Block back action
        }

        return false; // Allow back action
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => subscription.remove();
    }, [currentRoute, previousRoute])
  );

  return (
    <Box
      className="flex flex-col h-screen w-screen"
      style={{ flex: 1, backgroundColor: "#0C0C11", position: 'relative' }}
    >
      {/* Multiple Small Animated Bubbles */}
      <Animated.View
        entering={FadeIn.delay(200).duration(1500)}
        style={[
          {
            position: 'absolute',
            top: 80,
            right: 40,
            width: 20,
            height: 20,
            borderRadius: 10,
            backgroundColor: '#55DB26',
          },
          bubbleStyle1
        ]}
      />
      
      <Animated.View
        entering={FadeIn.delay(400).duration(1500)}
        style={[
          {
            position: 'absolute',
            top: 150,
            left: 30,
            width: 16,
            height: 16,
            borderRadius: 8,
            backgroundColor: '#55DB26',
          },
          bubbleStyle2
        ]}
      />
      
      <Animated.View
        entering={FadeIn.delay(600).duration(1500)}
        style={[
          {
            position: 'absolute',
            top: 220,
            right: 80,
            width: 24,
            height: 24,
            borderRadius: 12,
            backgroundColor: '#55DB26',
          },
          bubbleStyle3
        ]}
      />

      <Animated.View
        entering={FadeIn.delay(800).duration(1500)}
        style={[
          {
            position: 'absolute',
            top: 320,
            left: 60,
            width: 18,
            height: 18,
            borderRadius: 9,
            backgroundColor: '#55DB26',
          },
          bubbleStyle4
        ]}
      />

      <Animated.View
        entering={FadeIn.delay(1000).duration(1500)}
        style={[
          {
            position: 'absolute',
            top: 180,
            left: screenWidth * 0.7,
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: '#55DB26',
          },
          bubbleStyle5
        ]}
      />

      <Animated.View
        entering={FadeIn.delay(1200).duration(1500)}
        style={[
          {
            position: 'absolute',
            bottom: 300,
            left: 40,
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: '#55DB26',
          },
          bubbleStyle6
        ]}
      />

      <Animated.View
        entering={FadeIn.delay(1400).duration(1500)}
        style={[
          {
            position: 'absolute',
            bottom: 250,
            right: 60,
            width: 16,
            height: 16,
            borderRadius: 8,
            backgroundColor: '#55DB26',
          },
          bubbleStyle7
        ]}
      />

      <Animated.View
        entering={FadeIn.delay(1600).duration(1500)}
        style={[
          {
            position: 'absolute',
            bottom: 200,
            left: screenWidth * 0.3,
            width: 20,
            height: 20,
            borderRadius: 10,
            backgroundColor: '#55DB26',
          },
          bubbleStyle8
        ]}
      />

      {/* Additional smaller bubbles for more liveliness */}
      <Animated.View
        entering={FadeIn.delay(1800).duration(1500)}
        style={[
          {
            position: 'absolute',
            top: 120,
            left: screenWidth * 0.8,
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: '#55DB26',
          },
          bubbleStyle1
        ]}
      />

      <Animated.View
        entering={FadeIn.delay(2000).duration(1500)}
        style={[
          {
            position: 'absolute',
            top: 280,
            right: 20,
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: '#55DB26',
          },
          bubbleStyle3
        ]}
      />

      <Animated.View
        entering={FadeIn.delay(2200).duration(1500)}
        style={[
          {
            position: 'absolute',
            bottom: 350,
            right: screenWidth * 0.25,
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: '#55DB26',
          },
          bubbleStyle5
        ]}
      />

      <Animated.View
        entering={FadeIn.delay(2400).duration(1500)}
        style={[
          {
            position: 'absolute',
            top: 60,
            left: screenWidth * 0.4,
            width: 18,
            height: 18,
            borderRadius: 9,
            backgroundColor: '#55DB26',
          },
          bubbleStyle7
        ]}
      />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 8 }}
        showsVerticalScrollIndicator={false}
      >
        <Box
          className=" mb-4"
          style={{ backgroundColor: "rgba(27,30,44,1)", width: "100%" }}
        >
          <Header location={true} />
        </Box>

        <Box className="px-4 mb-1">
          <GameWidgets />
        </Box>
        <Box className="px-4 mb-7">
          <TurfCard />
        </Box>
        <Box className="px-4 mb-6">
          <RecentRecordingsSection />
        </Box>
      </ScrollView>

      {/* Nav bar + safe-area bottom padding */}
      {Platform.OS === "ios" ? (
        <Box
          className="w-full px-2 bg-app-backgroundColor"
          style={{ paddingBottom: insets.bottom - 1000 }}
        >
          <WidgetNavigationBar />
        </Box>
      ) : (
        <Box
          className="w-full px-2 bg-app-backgroundColor"
          style={{ paddingBottom: insets.bottom + 20 }}
        >
          <WidgetNavigationBar />
        </Box>
      )}
    </Box>
  );
}
