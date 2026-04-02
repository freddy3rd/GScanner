import * as shape from "d3-shape";
import React, { useMemo, useState } from "react";
import { Dimensions, Modal, Pressable, Text, View } from "react-native";
import Svg, {
  Defs,
  LinearGradient,
  Path,
  Rect,
  Stop,
  Text as SvgText,
} from "react-native-svg";
// Updated Imports for GH 2.x and Reanimated 4.x
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

interface DataPoint {
  date: string;
  value: number;
}

const { width: windowWidth } = Dimensions.get("window");
const graphWidth = windowWidth - 60;
const graphHeight = 220;
const TOOLTIP_WIDTH = 130;
const TOOLTIP_HEIGHT = 55;

const AnimatedSvg = Animated.createAnimatedComponent(Svg);

const throughputData: DataPoint[] = [
  { date: "MAY 01", value: 400 },
  { date: "MAY 07", value: 900 },
  { date: "MAY 14", value: 2410 },
  { date: "MAY 21", value: 1200 },
  { date: "MAY 28", value: 800 },
  { date: "JUN 01", value: 1400 },
];

const PerformanceGraph: React.FC = () => {
  const maxValue = Math.max(...throughputData.map((d) => d.value)) * 1.2;

  const activeX = useSharedValue(0);
  const isPressed = useSharedValue(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [activePoint, setActivePoint] = useState<DataPoint>(throughputData[0]);

  const updateActivePoint = (x: number) => {
    const rawIndex = Math.round(
      interpolate(
        x,
        [0, graphWidth],
        [0, throughputData.length - 1],
        Extrapolation.CLAMP,
      ),
    );
    const index = Math.max(0, Math.min(rawIndex, throughputData.length - 1));
    setActivePoint(throughputData[index]);
  };

  // 1. New Gesture API (This replaces useAnimatedGestureHandler)
  const panGesture = Gesture.Pan()
    .onBegin((e) => {
      isPressed.value = true;
      activeX.value = e.x;
      runOnJS(setModalVisible)(true);
      runOnJS(updateActivePoint)(e.x);
    })
    .onUpdate((e) => {
      activeX.value = e.x;
      runOnJS(updateActivePoint)(e.x);
    })
    .onFinalize(() => {
      isPressed.value = false;
      runOnJS(setModalVisible)(false);
    });

  const tooltipAnimatedStyle = useAnimatedStyle(() => {
    // Map touch X to data index
    const index = Math.round(
      interpolate(
        activeX.value,
        [0, graphWidth],
        [0, throughputData.length - 1],
        Extrapolation.CLAMP,
      ),
    );

    const xPos = (index * graphWidth) / (throughputData.length - 1);
    const val = throughputData[index]?.value || 0;
    const yPos = graphHeight - (val * graphHeight) / maxValue;

    return {
      transform: [
        { translateX: xPos - TOOLTIP_WIDTH / 2 },
        { translateY: yPos - TOOLTIP_HEIGHT - 15 },
      ],
      opacity: isPressed.value ? 1 : 0,
    };
  });

  const lineGenerator = shape
    .line<DataPoint>()
    .x((_, i) => (i * graphWidth) / (throughputData.length - 1))
    .y((d) => graphHeight - (d.value * graphHeight) / maxValue)
    .curve(shape.curveCatmullRom.alpha(0.5));

  const areaGenerator = shape
    .area<DataPoint>()
    .x((_, i) => (i * graphWidth) / (throughputData.length - 1))
    .y1((d) => graphHeight - (d.value * graphHeight) / maxValue)
    .y0(graphHeight)
    .curve(shape.curveCatmullRom.alpha(0.5));

  const dLine = useMemo(() => lineGenerator(throughputData) || "", []);
  const dArea = useMemo(() => areaGenerator(throughputData) || "", []);

  return (
    <View className="flex-1 items-center justify-center relative overflow-hidden">
      {/* <StatusBar barStyle="light-content" /> */}

      <View className="w-full ">
        {/* Header Section */}
        <View className="flex-row justify-between items-center w-full mb-8">
          <View>
            <Text className="font-bold text-headline-lg text-white leading-tight">
              Stock{"\n"}Movement
            </Text>
            <Text className="text-label-xs text-on-surface-variant tracking-widest mt-1">
              30-DAY TURNOVER VELOCITY
            </Text>
          </View>

          <View className="flex-row gap-2">
            <View className="bg-surface-highest rounded-full">
              <View className="rounded-full" />
              <Text className="px-4 font-mono text-title-md text-cyan-300">
                LIVE
              </Text>
            </View>
            <View className="bg-surface-highest rounded-full">
              <View className="rounded-full" />
              <Text className="px-4 font-mono text-title-md text-on-surface">
                MONTH
              </Text>
            </View>
          </View>
        </View>

        {/* 2. New GestureDetector wrapper */}
        <GestureDetector gesture={panGesture}>
          <View style={{ width: graphWidth, height: graphHeight }}>
            <Svg width={graphWidth} height={graphHeight}>
              <Defs>
                <LinearGradient
                  id="gradientFill"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <Stop offset="0%" stopColor="#00d9ff" stopOpacity="0.3" />
                  <Stop offset="100%" stopColor="#0d112a" stopOpacity="0" />
                </LinearGradient>
              </Defs>

              <Path d={dArea} fill="url(#gradientFill)" />
              <Path d={dLine} stroke="#afecff" strokeWidth={3} fill="none" />

              <AnimatedSvg style={tooltipAnimatedStyle}>
                <Rect
                  width={TOOLTIP_WIDTH}
                  height={TOOLTIP_HEIGHT}
                  rx={8}
                  fill="#1a1e37"
                  stroke="rgba(175, 236, 255, 0.2)"
                  strokeWidth={1}
                />
                <SvgText
                  x={TOOLTIP_WIDTH / 2}
                  y={20}
                  fontSize={9}
                  fill="#bbc9ce"
                  textAnchor="middle"
                >
                  TRACKING UNITS
                </SvgText>
                <SvgText
                  x={TOOLTIP_WIDTH / 2}
                  y={42}
                  fontSize={14}
                  fontWeight="bold"
                  fill="#00d9ff"
                  textAnchor="middle"
                >
                  SLIDE TO VIEW
                </SvgText>
              </AnimatedSvg>
            </Svg>

            <View className="flex-row justify-between">
              {throughputData.map((d, i) => (
                <Text
                  key={i}
                  className="font-mono text-[9px] text-on-surface-variant"
                >
                  {d.date}
                </Text>
              ))}
            </View>
          </View>
        </GestureDetector>

        <Modal
          visible={modalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <View className="flex-1 bg-black/60 justify-center items-center">
            <View className="w-[280] p-5 bg-surface-low rounded-2xl border border-white/20">
              <Text className="text-white text-lg font-bold mb-2">
                Performance details
              </Text>
              <Text className="text-gray-200 text-sm mb-1">
                Date: {activePoint.date}
              </Text>
              <Text className="text-gray-200 text-sm mb-4">
                Value: {activePoint.value}
              </Text>
              <Pressable
                className="bg-cyan-500 rounded-lg px-4 py-2 items-center"
                onPress={() => setModalVisible(false)}
              >
                <Text className="text-slate-900 font-semibold">Close</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
};

export default PerformanceGraph;
