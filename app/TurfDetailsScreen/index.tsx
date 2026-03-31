

import TurfAddressMap from "@/components/screens/turfInfo/components/TurfAddressMap";
import TurfAmenities from "@/components/screens/turfInfo/components/TurfAmenities";
import TurfCarousel from "@/components/screens/turfInfo/components/TurfCarousel";
import TurfDescription from "@/components/screens/turfInfo/components/TurfDescription";
import TurfHeader from "@/components/screens/turfInfo/components/TurfHeader";
import { TurfImage } from "@/components/screens/turfInfo/types";
import { Box } from "@/components/ui/box";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { ScrollView } from "react-native";



export default function TurfDetailsScreen() {
  const navigation = useNavigation();

  const { turf } = useLocalSearchParams();
  const turfDetails = JSON.parse(turf || '{}')


  return (
    <Box
      className="flex-1 bg-app-backgroundColor"
      style={{ flex: 1, backgroundColor: "#0C0C11" }}
    >
      <TurfHeader name={turfDetails.name} onBack={() => navigation.goBack()} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <TurfCarousel
          images={turfDetails?.turfImages?.map(
            (img: TurfImage) => img.image ?? img.image_url
          )}
          fallbackAssets={[]}
        />
        <TurfDescription text={turfDetails.description} />
        {
          turfDetails.amenitiesList &&      <TurfAmenities items={turfDetails.amenitiesList} />
        }
   
        <TurfAddressMap
          location={{
            ...turfDetails.geo_location,
            coordinates: (
              Array.isArray(turfDetails.geo_location?.coordinates) &&
              turfDetails.geo_location.coordinates.length >= 2
            )
              ? [
                turfDetails.geo_location.coordinates[0],
                turfDetails.geo_location.coordinates[1],
              ] as [number, number]
              : [0, 0], // fallback to a default safe coordinate (e.g. lat/lng 0)
          }}
          address={turfDetails.address_line || ''}
          phone={turfDetails.contact_phone || ''}
        />
      </ScrollView>
    </Box>
  );
}