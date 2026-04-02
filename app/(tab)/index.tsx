import AppHeader from "@/components/header";
import { Categories, indexCard } from "@/constants/data";
import "@/global.css";

import { LinearGradient } from "expo-linear-gradient";
import { styled } from "nativewind";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

import { icons } from "@/constants/icons";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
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
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-gray-200 tracking-label uppercase">
          System Status: Optional
        </Text>
        <Text className="text-gray-200 text-display-lg font-bold">
          Inventory{"\n"}Dashboard
        </Text>

        <View className="flex-row gap-4 py-4">
          {/* EXPORT REPORT */}
          <TouchableOpacity className="flex-1 bg-[#16233B] py-5 rounded-2xl items-center justify-center">
            <Text className="text-gray-300 font-semibold tracking-wider">
              EXPORT{"\n"}REPORT
            </Text>
          </TouchableOpacity>

          {/* GENERATE BATCH */}
          <TouchableOpacity className="flex-1 bg-cyan-400 py-5 rounded-2xl items-center justify-center">
            <Text className="text-slate-900 font-semibold tracking-wider text-center">
              GENERATE{"\n"}BATCH
            </Text>
          </TouchableOpacity>
        </View>

        <View className="flex-col gap-4 py-4">
          {indexCard.map((card) => (
            <LinearGradient
              key={card.id}
              colors={card.color}
              start={card.start}
              end={card.end}
              className="card-elevated rounded-4xl overflow-hidden"
            >
              <View className="flex-row justify-between">
                <Text className="text-gray-300 text-display-sm font-bold">
                  {card.title}
                </Text>
                <Image
                  source={card.icon}
                  resizeMode="contain"
                  style={{
                    width: 24,
                    height: 24,
                    tintColor: card.iconTint,
                  }}
                />
              </View>
              <View className="h-30 justify-end">
                <Text className="text-gray-200 text-display-lg font-bold tracking-tighter ">
                  {card.value}
                </Text>
                <Text className="text-gray-400 text-body-sm">
                  {card.subTitle}
                </Text>
              </View>
            </LinearGradient>
          ))}
        </View>

        {/* <View className="relative p-6  bg-surface-low rounded-3xl shadow-lg">
            <PerformanceGraph />
          </View> */}

        <View className="relative p-6 my-4 bg-surface-low rounded-3xl shadow-lg">
          {/* Header */}
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-gray-200 text-headline-md font-bold">
              Stock Categories
            </Text>
          </View>

          {/* Categories */}
          {Categories.map((category) => (
            <View
              key={category.id}
              className="flex-row items-center gap-4 py-4 border-b border-white/5 last:border-b-0"
            >
              {/* Icon Container */}
              <View
                className="p-3 rounded-2xl"
                style={{
                  backgroundColor: `${category.color}20`, // soft tint bg
                }}
              >
                <Image
                  source={category.icon}
                  resizeMode="contain"
                  style={{
                    width: 28,
                    height: 28,
                    tintColor: category.color,
                  }}
                />
              </View>

              {/* Content */}
              <View className="flex-1">
                {/* Title Row */}
                <View className="flex-row justify-between items-center">
                  <Text className="text-gray-100 text-headline-sm font-medium">
                    {category.name}
                  </Text>

                  {/* Optional percentage */}
                  <Text className="text-md font-semibold text-on-surface">
                    {category.stock ?? 0}%
                  </Text>
                </View>

                {/* Progress Track */}
                <View className="w-full h-[6px] bg-surface-high rounded-full mt-2 overflow-hidden">
                  <View
                    className="h-full rounded-full"
                    style={{
                      width: `${category.stock ?? 60}%`,
                      backgroundColor: category.color,
                    }}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
    // <GestureHandlerRootView style={{ flex: 1 }}>
    // </GestureHandlerRootView>
  );
}
