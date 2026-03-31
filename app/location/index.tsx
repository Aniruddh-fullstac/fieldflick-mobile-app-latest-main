import ArrowLeftIcon from "@/components/assets/icons/go-back-button.svg";
import LocationMarker from "@/components/assets/icons/locationMarkerLogo.svg";
import WidgetNavigationBar from "@/components/screens/home/components/widgetbar";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { useCustomModal } from "@/hooks/useCustomModal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native"; // Use AsyncStorage to persist data
import MapView, { Marker } from "react-native-maps";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const hotspots = [
  {
    lat: 19.096588422650214,
    lng: 72.84020512200809,
    title: "MANIBEN NANAVATI WOMENS COLLEGE",
    description: "MANIBEN NANAVATI WOMENS COLLEGE",
  },
  {
    lat: 19.182276035018283,
    lng: 72.8355899117612,
    title: "Goregaon Sports Club",
    description: "This is Goregaon Sports Club",
  },
];

export default function MapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [location, setLocation] =
    useState<Location.LocationObjectCoords | null>(null);
  const [loading, setLoading] = useState(true);
  const { showError, ModalComponent } = useCustomModal();

  const handleBackPress = () => {
    router.back();
  };

  useEffect(() => {
    const getLocation = async () => {
      const storedLocation = await AsyncStorage.getItem("userLocation");
      if (storedLocation) {
        setLocation(JSON.parse(storedLocation));
        setLoading(false); // No need to fetch the location if cached data is found
      } else {
        // If no cached location, request permission and fetch location
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          showError(
            "Permission Denied",
            "Location access is required to view map."
          );
          setLoading(false);
          return;
        }

        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc.coords);
        AsyncStorage.setItem("userLocation", JSON.stringify(loc.coords)); // Store the location data
        setLoading(false);
      }
    };

    getLocation();
  }, [showError]);

  function openDirections(lat: number, lng: number, label: string) {
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
    const appleMapsUrl = `http://maps.apple.com/?daddr=${lat},${lng}&dirflg=d`;
    const url = Platform.OS === "ios" ? appleMapsUrl : googleMapsUrl;
    Linking.canOpenURL(url)
      .then((supported) => {
        if (!supported) {
          showError(
            "Cannot open maps",
            "No map app found to handle directions."
          );
        } else {
          return Linking.openURL(url);
        }
      })
      .catch((err) => console.error("Error opening maps:", err));
  }

  if (loading || !location) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="rgb(85,219,38)" />
        <Text style={{ marginTop: 10 }}>Loading location...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity 
        onPress={handleBackPress}
        style={[
          styles.backButton,
          { top: insets.top }
        ]}
      >
        <ArrowLeftIcon width={24} height={24} />
      </TouchableOpacity>

      <MapView
        style={StyleSheet.absoluteFill}
        showsUserLocation
        initialRegion={{
          latitude: 19.076,
          longitude: 72.8777,
          latitudeDelta: 0.3,
          longitudeDelta: 0.3,
        }}
      >
        {hotspots.map((spot, index) => (
          <Marker
            key={index}
            coordinate={{ latitude: spot.lat, longitude: spot.lng }}
            anchor={{ x: 0.5, y: 1 }}
            onPress={() => openDirections(spot.lat, spot.lng, spot.title)}
          >
            <View style={styles.pinWrapper}>
              <LocationMarker fill="#B6FC00" />
            </View>
          </Marker>
        ))}
      </MapView>

      <Box style={{ position: "relative", bottom: 120 }}>
        <WidgetNavigationBar />
      </Box>
      
      {/* Custom Modal */}
      <ModalComponent />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0C0C11",
  },
  pinWrapper: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  backButton: {
    position: "absolute",
    left: 20,
    top: 40,
    zIndex: 10,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },
});
