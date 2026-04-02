import { icons } from "@/constants/icons";
import { Image } from "expo-image";
import React from "react";
import { Text, View } from "react-native";

const ItemList = ({
  id,
  name,
  price,
  stock,
  retail_price,
  surcharge,
  description,
  expected_profit,
}: ProductItem) => {
  const isLowStock = typeof stock === "number" ? stock <= 5 : false;

  return (
    <View className="bg-surface-high rounded-3xl p-4 mb-3 border border-outline-variant/20">
      {/* Header — icon + name */}
      <View className="flex-row items-center gap-3 mb-3">
        <View className="p-3 bg-surface-highest rounded-2xl">
          <Image
            source={icons.can}
            style={{ width: 24, height: 24 }}
            tintColor="#00d9ff"
          />
        </View>
        <View className="flex-1">
          <Text className="text-on-surface font-bold text-title-lg font-display">
            {description}
          </Text>
        </View>

        {/* Live / low stock beacon */}
        <View
          className={`flex-row items-center gap-1.5 px-3 py-1 rounded-full border ${
            isLowStock
              ? "bg-error-surface border-error/20"
              : "bg-tertiary-container border-tertiary/20"
          }`}
        >
          <View
            className={`w-1.5 h-1.5 rounded-full ${
              isLowStock
                ? "bg-error animate-beacon"
                : "bg-tertiary animate-beacon"
            }`}
          />
          <Text
            className={`text-label-md font-mono font-semibold ${
              isLowStock ? "text-error" : "text-tertiary"
            }`}
          >
            {stock} pcs
          </Text>
        </View>
      </View>

      {/* Divider */}
      <View className="h-px bg-surface-highest mb-3" />

      {/* Stats grid */}
      <View className="flex-row flex-wrap gap-y-4">
        {/* Price */}
        <View className="w-1/3">
          <Text className="text-on-surface-variant text-label-md font-mono tracking-label uppercase mb-1">
            Price
          </Text>
          <Text className="text-primary-container font-semibold text-title-sm font-display">
            {price}
          </Text>
        </View>

        {/* Retail */}
        <View className="w-1/3">
          <Text className="text-on-surface-variant text-label-md font-mono tracking-label uppercase mb-1">
            Retail
          </Text>
          <Text className="text-on-surface font-medium text-title-sm">
            {retail_price}
          </Text>
        </View>

        {/* Surcharge */}
        <View className="w-1/3">
          <Text className="text-on-surface-variant text-label-md font-mono tracking-label uppercase mb-1">
            Surcharge
          </Text>
          <Text className="text-on-surface font-medium text-title-sm">
            {surcharge}
          </Text>
        </View>

        {/* Divider */}
        <View className="w-full h-px bg-surface-highest" />

        {/* Expected profit — full width, highlighted */}
        <View className="w-full flex-row items-center justify-between">
          <Text className="text-on-surface-variant text-label-md font-mono tracking-label uppercase">
            Expected Profit
          </Text>
          <View className="flex-row items-center gap-2 bg-secondary-container px-3 py-1.5 rounded-xl">
            <Image
              source={icons.trending_up}
              style={{ width: 16, height: 16 }}
              tintColor="#ebb2ff"
            />
            <Text className="text-secondary font-semibold text-title-sm font-display">
              {expected_profit}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ItemList;
