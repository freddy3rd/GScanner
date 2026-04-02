import Camera from "@/components/camera";
import AppHeader from "@/components/header";
import ItemList from "@/components/itemList";
import { initialProduct } from "@/constants/data";
import { icons } from "@/constants/icons";
import { GoogleGenAI } from "@google/genai";
import { useIsFocused } from "@react-navigation/native";
import { CameraCapturedPicture } from "expo-camera";
import { File } from "expo-file-system/next";
import { Image } from "expo-image";
import { styled } from "nativewind";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);
const genAI = new GoogleGenAI({
  apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY!,
});

const Scan = () => {
  const isFocused = useIsFocused();
  const [manualCameraEnabled, setManualCameraEnabled] = useState(false);
  const [products, setProducts] = useState(initialProduct);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [response, setResponse] = useState<ProductItem[] | null>(null);
  const cameraRef = useRef<any>(null);
  // const [mediaPermission, requestMediaPermission] =
  //   MediaLibrary.usePermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  // async function gemini_ai() {
  //   try {
  //     const result = await genAI.models.generateContent({
  //       model: "gemini-3-flash-preview",
  //       contents: "Hello",
  //     });
  //     setResponse(result.text ?? null); // ✅ result.text not result.data

  //     console.log(response);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  async function gemini_ai(photo: CameraCapturedPicture) {
    const file = new File(photo.uri);
    const base64 = await file.base64();
    try {
      const prompt = `Analyze the attached receipt image and extract product info into this JSON format:
      [{ 
        id: string (barcode), 
        name: string (raw text), 
        description: string (expanded/real name), 
        price: number, 
        stock: number, 
        retail_price: number, 
        surcharge: "0", 
        expected_profit: 0 
      }]
      Decipher abbreviations like 'PF' to 'Purefoods' and 'SRD' to 'Sardines'. Return ONLY the JSON array.`;

      const result = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            role: "user",
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: "image/jpeg", // or "image/png"
                  data: base64, // The base64 string without the "data:image/jpeg;base64," prefix
                },
              },
            ],
          },
        ],
      });

      if (!result.text) return;

      setAnalyzing(true);
      // Extract the text and clean it (in case the AI adds markdown backticks)
      if (result.text) {
        setAnalyzing(false);
      }
      const rawText = result.text.replace(/```json|```/g, "").trim();
      const jsonResponse = JSON.parse(rawText);

      setResponse(jsonResponse);
    } catch (error) {
      console.error("Error parsing receipt:", error);
    }
  }

  // const takePhoto = async () => {
  //   // ✅ moved above all early returns

  //   if (cameraRef.current?.takePictureAsync) {
  //     const photo = await cameraRef.current.takePictureAsync({
  //       quality: 0.8,
  //       base64: false,
  //       skipProcessing: true,
  //     });
  //     setPhotoUri(photo.uri);
  //   }
  // };
  const takePhoto = async () => {
    if (cameraRef.current) {
      const result = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
        skipProcessing: true,
      });

      setPhotoUri(result);
      // await gemini_ai(result);
    }
  };
  useEffect(() => {
    // auto-off when leaving scan tab
    if (!isFocused) {
      setManualCameraEnabled(false);
    }
  }, [isFocused]);

  const cameraEnabled = isFocused && manualCameraEnabled;

  const updateSurcharge = (id: string, value: string) => {
    const cleanedValue = value.replace(/[^0-9.]/g, "");
    const surchargeValue = Number(cleanedValue);
    const parsedSurcharge = Number.isNaN(surchargeValue) ? 0 : surchargeValue;

    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        const expected_profit =
          item.retail_price - item.price + parsedSurcharge;

        return {
          ...item,
          surcharge: cleanedValue,
          expected_profit,
        };
      }),
    );
  };
  return (
    <SafeAreaView className="flex-1 bg-[#0F172A] p-5">
      <AppHeader
        title="GScanner"
        rightActions={[
          { icon: icons.alert, onPress: () => {}, colorTint: "#e2eaed" },
          { icon: icons.circle_user, onPress: () => {}, colorTint: "#e2eaed" },
        ]}
        leftAction={{
          icon: icons.dashboard,
          onPress: () => {},
          colorTint: "#8ae6fb",
        }}
      />

      {/* PAGE SCROLL */}
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Scanner Preview */}
        <View className="h-150 my-4 relative ">
          <Camera
            isOn={cameraEnabled}
            cameraRef={cameraRef}
            analyzing={analyzing}
            photo={photoUri}
          />

          {/* {!analyzing && (
          )} */}
          {!cameraEnabled && (
            <View className="absolute inset-0 justify-center items-center">
              <TouchableOpacity
                onPress={() => setManualCameraEnabled((prev) => !prev)}
                className="px-4 py-2 rounded-xl bg-cyan-200 w-20"
              >
                <Text className="font-bold text-sm text-slate-900 text-center w-max">
                  Turn On
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Capture Button */}
        <TouchableOpacity
          className="mb-3 rounded-3xl bg-cyan-200 active:opacity-80"
          onPress={takePhoto}
        >
          <View className="flex-row gap-3 p-4 items-center justify-center">
            <Image
              source={icons.camera}
              style={{ width: 28, height: 28, tintColor: "#2f334e" }}
            />
            <Text className="text-surface-high font-bold tracking-wide">
              CAPTURE
            </Text>
          </View>
        </TouchableOpacity>
        {/* {photoUri ? (
          <Image
            source={{ uri: photoUri }} // ✅ works directly
            style={{ width: 200, height: 200 }}
          />
        ) : (
          <Text className="text-on-surface"> {photoUri || "null"}</Text>
        )} */}
        {/* Date Card */}
        <View className="bg-surface-high rounded-3xl p-4 flex-row gap-3 items-center">
          <View className="p-4 bg-surface-highest rounded-2xl">
            <Image
              source={icons.calendar}
              style={{ width: 28, height: 28, tintColor: "#AE72FF" }}
            />
          </View>

          <View>
            <Text className="text-label-lg font-bold text-on-surface-variant tracking-wider">
              Date Captured
            </Text>
            <Text className="text-headline-md font-bold text-on-surface tracking-wider">
              DEC 2025
            </Text>
          </View>
        </View>

        {/* ================= TABLE ================= */}
        <View className="mt-6 ">
          {/* Horizontal Scroll */}

          {/* Vertical Scroll (FlatList) */}
          <FlatList
            data={response}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ItemList {...item} />}
            ListEmptyComponent={
              <Text className="text-headline-md font-bold text-on-surface">
                No Item Listed.
              </Text>
            }
            ItemSeparatorComponent={() => <View className="h-2" />}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            // parent ScrollView handles page scroll
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Scan;
