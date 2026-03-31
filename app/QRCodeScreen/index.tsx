import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { CameraView, useCameraPermissions } from "expo-camera";

import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import PermissionRequestView from "@/components/screens/recording/components/PermissionRequestView";
import ScanOverlay from "@/components/screens/recording/components/ScanOverlay";
import { QrCodeDataSchema } from "@/components/screens/recording/data/recordingSchema";
import { useQrCamera } from "@/components/screens/recording/hooks/useQRCamera";
import { Paths } from "@/data/paths";
import { useRouter } from "expo-router";

// If you have a typed RootStackParamList, replace `any` with your actual type:
type QrScanNavProp = NativeStackNavigationProp<any, any>;

export default function QRCodeScanner() {
  const router = useRouter();

  // 1️⃣ Prepare to request camera permission with the new hook
  const [permissionInfo, requestPermission] = useCameraPermissions();

  // 2️⃣ Called when a valid QR payload is parsed & validated by our hook
  const onValidQr = React.useCallback(
    (valid: QrCodeDataSchema) => {
      console.log("Valid QR Code Data:", valid);

      router.push({
        pathname: Paths.SelectTimeDurationScreen,
        params: {
          GroundDescription: valid.GroundDescription,
          Name: valid.Name,
          GroundLocation: valid.GroundLocation,
          Size: valid.Size,
          turfId: valid.turfId,
          cameraId: valid.cameraId,
        },
      });

      // router.push(Paths.SelectTimeDurationScreen, {
      //   GroundDescription: valid.GroundDescription,
      //   Name: valid.Name,
      //   GroundLocation: valid.GroundLocation,
      //   Size: valid.Size,
      // });
    },
    [router]
  );

  // 3️⃣ Extract the scanning logic from our custom hook
  const { scanned, handleBarCodeScanned, resetScan } = useQrCamera(onValidQr);

  // 4️⃣ If camera permission is still loading (“null”), show blank
  if (permissionInfo === null) {
    return <View style={styles.blank} />;
  }

  // 5️⃣ If permission is not granted yet, show our PermissionRequestView
  if (!permissionInfo.granted) {
    return (
      <PermissionRequestView
        status={permissionInfo.status}
        onRetry={async () => {
          const result = await requestPermission();
          // Reset scanning state so user can scan again if needed
          resetScan();
        }}
      />
    );
  }

  // 6️⃣ Now that permission is granted, render the CameraView + overlay
  return (
    <View style={styles.container}>
      {!scanned ? (
        <CameraView
          style={StyleSheet.absoluteFill}
          onBarcodeScanned={handleBarCodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ["qr"],
          }}
        />
      ) : (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#B6FC00" />
          <Text style={styles.infoText}>QR Scanned. Redirecting…</Text>
        </View>
      )}

      {/* Always show the overlay prompt while scanning */}
      {!scanned && <ScanOverlay />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  blank: {
    flex: 1,
    backgroundColor: "#000",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  infoText: {
    color: "#fff",
    fontSize: 16,
    marginTop: 12,
    textAlign: "center",
    paddingHorizontal: 20,
  },
});
