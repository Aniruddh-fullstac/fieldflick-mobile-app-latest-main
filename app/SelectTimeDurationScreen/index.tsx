import CalendarIcon from "@/components/assets/icons/calendar.svg";
import CloseIcon from "@/components/assets/icons/cross.svg";
import SoccerFieldIcon from "@/components/assets/icons/soccer-field.svg";
import SelectTimeDuration from "@/components/screens/recording/components/SelectTimeDuration";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Paths } from "@/data/paths";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import React, { useState } from "react";
import { Pressable, TouchableOpacity, View } from "react-native";

export default function SelectTimeDurationScreen() {
  const router = useRouter();

  const { Name, GroundLocation, Size, turfId, cameraId } = useLocalSearchParams();

  console.log(
    "this is name in selecttime duration ",
    Name,
    GroundLocation,
    Size,
    turfId,
    cameraId
  );

  const parseMinutes = (raw: string | null): number => {
    if (!raw) return 30;
    const num = parseInt(raw.replace(/\D/g, ""), 10);
    return isNaN(num) ? 30 : num;
  };

  const possibleDurations = [ 30, 60, 90, 120, 150, 180, 210, 240, 270]; // in minutes
  const initialMinutes = parseMinutes(Size);
  const [chosenMinutes, setChosenMinutes] = useState<number>(
    possibleDurations.includes(initialMinutes)
      ? initialMinutes
      : possibleDurations[0]
  );

  const handleConfirm = () => {
    router.push({
      pathname: Paths.MainRecordingScreen,
      params: {
        Name,
        GroundLocation,
        ChoosenTimeInMinutes: chosenMinutes,
        turfId: turfId,
        cameraId: cameraId,
      },
    });
  };

  // Format today's date as "2nd June 2025"
  const formatDate = (date: Date) => {
    const day = date.getDate();
    const suffix =
      day % 10 === 1 && day !== 11
        ? "st"
        : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
        ? "rd"
        : "th";
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    return `${day}${suffix} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const todayFormatted = formatDate(new Date());
  const navigation =
    useNavigation();
  return (
    <View
      className="flex-1 px-4 pt-5 "
      style={{ flex: 1, backgroundColor: "#0C0C11" }}
    >
      <Box className="absolute top-4 right-4 z-10">
        <Pressable onPress={() => navigation.goBack()}>
          <CloseIcon  width={12} height={24} fill="#fff" />
        </Pressable>
      </Box>

      {/* Turf Name at top */}
      <View className="items-center mb-6 pt-20">
        <Text size="4xl" bold className="">
          {Name}
        </Text>
        <Text size="md" className="text-app-secondaryColor mt-1">
          {GroundLocation}
        </Text>
      </View>

      {/* Date Card */}
      <View className="bg-app-cardBackgroundColor rounded-xl  pt-7 pb-8 px-4 mb-6 mx-2">
        <Text size="xl" bold className=" mb-2 text-center">
          Date
        </Text>
        <View className="flex-row items-center justify-center">
          <CalendarIcon width={16} height={16} className="bg-app-baseColor" />
          <Text size="lg" className="ml-2">
            {todayFormatted}
          </Text>
        </View>
      </View>

      {/* Ground Details Card */}
      <View className="bg-app-cardBackgroundColor rounded-xl pt-7 pb-8 px-4 mb-6 mx-2">
        <Text size="xl" bold className=" mb-2 text-center">
          Ground Details
        </Text>
        <View className="flex-row justify-around">
          <View className="items-center">
            <View className="items-center flex-row">
              <SoccerFieldIcon
                width={18}
                height={18}
                className="mr-2 bg-app-baseColor"
              />
              <Text size="lg" bold className="ml-2">
                Number :
              </Text>
              <Text size="lg" bold className="ml-1">
                1 |
              </Text>
              <Text size="lg" bold className="ml-1">
                Size :
              </Text>
              <Text size="lg" bold className="ml-1">
                Standard
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Duration Selection */}
      <View className="mx-2">
        <SelectTimeDuration
          durations={possibleDurations}
          selectedDuration={chosenMinutes}
          onSelectDuration={setChosenMinutes}
        />
      </View>

      {/* Confirm Button at Bottom */}
      <View className="flex-1 justify-end mb-8">
        <TouchableOpacity
          className="bg-app-baseColor py-4 rounded-full items-center mx-4"
          onPress={handleConfirm}
        >
          <Text size="lg" className="text-black font-bold">
            Confirm{" "}
            {chosenMinutes >= 60
              ? `${(chosenMinutes / 60).toFixed(1).replace(/\.0$/, "")} hr${
                  chosenMinutes >= 120 ? "s" : ""
                }`
              : `${chosenMinutes} min`}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
