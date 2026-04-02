import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import React, { RefObject, useState } from "react";
import {
  ActivityIndicatorBase,
  Button,
  StyleSheet,
  Text,
  View,
} from "react-native";

type CameraProps = {
  isOn: boolean;
  cameraRef: RefObject<CameraView>;
  analyzing: boolean;
  photo: string | null;
};

const Camera = ({ isOn, cameraRef, analyzing, photo }: CameraProps) => {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();

  // 1. Camera is off
  if (!isOn) {
    return <View className="w-full h-full bg-surface-highest rounded-3xl" />;
  }

  // 2. Permission not yet granted
  if (!permission?.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Camera permission is required</Text>
        <Button onPress={requestPermission} title="Grant Permission" />
      </View>
    );
  }

  if (analyzing) {
    return (
      <>
        <View className="absolute inset-0 justify-center items-center z-10">
          <ActivityIndicatorBase size="large" color="#22d3ee" />
          <Text className="text-title-lg text-cyan-300 font-bold mt-2">
            Reading Data...
          </Text>
        </View>
        <View className="absolute inset-0 bg-black" />
        <Image
          source={photo}
          style={{ width: "100%", height: "100%", position: "absolute" }}
          blurRadius={10}
        />
      </>
    );
  }
  // 3. Camera is on and permission granted
  return (
    <CameraView
      ref={cameraRef} // ✅ attach ref
      style={styles.camera} // ✅ needs flex: 1 to be visible
      facing={facing}
    />
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center" },
  camera: { flex: 1 }, // ✅ required or camera shows as 0px
  buttonContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "transparent",
    margin: 64,
  },
  button: { flex: 1, alignSelf: "flex-end", alignItems: "center" },
  text: { fontSize: 24, fontWeight: "bold", color: "white" },
  message: { textAlign: "center", paddingBottom: 10, color: "white" },
});

export default Camera;
