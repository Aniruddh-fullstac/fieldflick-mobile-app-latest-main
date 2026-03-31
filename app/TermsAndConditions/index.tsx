// src/screens/TurfDisclaimerScreen.tsx

import { RootStackParamList } from "@/app/App";
import FieldIcon from "@/components/assets/icons/football.svg";
import CloseIcon from "@/components/assets/icons/videoCamera.svg";
import { Box } from "@/components/ui/box";
import { Divider } from "@/components/ui/divider";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Paths } from "@/data/paths";
import { RouteProp, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView } from "react-native";

const points = [
  "Recording services are billed at Rs 350 per hour. The final cost may vary based on the total game duration.",
  "Payment is required after the game to ensure a smooth recording process.",
  "Recorded footage will be made available only upon receipt of full payment.",
  "By using Field Flicks, you consent to the use of the recordings for marketing, promotional activities, and data storage.",
];

type TurfDisclaimerProps = RouteProp<
  RootStackParamList,
  typeof Paths.TermsAndConditions
>;
export default function TurfDisclaimerScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { GroundLocation, Name, ChoosenTimeInMinutes } = useLocalSearchParams();
  const router = useRouter();

  return (
    <Box
      className="flex-1 bg-app-backgroundColor"
      style={{ flex: 1, backgroundColor: "#0C0C11" }}
    >
      {/* Close button */}
      <Box className="absolute top-4 right-4 z-10">
        <Pressable onPress={() => navigation.goBack()}>
          <CloseIcon width={24} height={24} fill="#FFF" />
        </Pressable>
      </Box>

      <VStack className="flex-1 px-6 pt-12 space-y-4">
        {/* Title */}
        <Text size="2xl" bold className=" text-center mt-4 mb-3">
          {Name}
          {"\n"}
          {GroundLocation}
        </Text>

        {/* Ground-number pill */}
        <Box
          className="mb-10 mt-5 bg-app-baseColor rounded-full items-center justify-center py-3 px-6 self-center"
          style={{ width: "60%" }}
        >
          <HStack className="items-center">
            <FieldIcon width={16} height={16} fill="#FFFFFF" className="mr-2" />
            <Text size="md" bold className="text-black ml-3">
              Ground number 001
            </Text>
          </HStack>
        </Box>

        <Divider className="border-gray-700 mb-4" />

        {/* Disclaimer */}
        <Box className="pt-4 flex-1">
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text size="xl" className=" mb-2">
              <Text bold>Disclaimer:</Text>
            </Text>
            <Text size="xl" className="mb-2 text-app-baseColor" bold>
              Thank you for choosing Field Flicks!
            </Text>
            <Text size="lg" className="text-app-secondaryColor mb-10">
              Please review and accept the following terms to proceed with your
              recording:
            </Text>
            <VStack space="lg">
              {points.map((pt, i) => (
                <HStack key={i} space="sm" className="items-start">
                  {/* bullet */}
                  <Text size="sm" className="text-app-secondaryColor mt-1">
                    •
                  </Text>
                  {/* content; flex-shrink so it wraps within the screen */}
                  <Text
                    size="lg"
                    className="text-app-secondaryColor flex-shrink"
                  >
                    {pt}
                  </Text>
                </HStack>
              ))}
            </VStack>
          </ScrollView>
        </Box>
      </VStack>
      <Pressable
        onPress={() =>
          
          router.push({
            pathname: '/MainRecordingScreen',
            params: { Name, GroundLocation, ChoosenTimeInMinutes: String(ChoosenTimeInMinutes) },
          })
        }
      >
        <Box className="px-6 pb-8 rounded-full">
          <LinearGradient
            colors={["#B6FC00", "#55DB26"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="w-full py-4 rounded-full items-center"
          >
            <Text size="lg" bold className="text-black">
              Lets Go
            </Text>
          </LinearGradient>
        </Box>
      </Pressable>
    </Box>
  );
}
