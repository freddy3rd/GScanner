import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

/* ───────────────── TYPES ───────────────── */

type HeaderVariant = "default" | "transparent" | "minimal" | "large";

interface HeaderAction {
  icon: string;
  onPress: () => void;
  label?: string;
  colorTint?: string;
}

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  variant?: HeaderVariant;
  leftAction?: HeaderAction;
  rightActions?: HeaderAction[];
  showBackButton?: boolean;
  onBack?: () => void;
  scrollY?: Animated.Value;
}

/* ───────────────── CONSTANTS ───────────────── */

const HEADER_HEIGHT = 60;

const COLORS = {
  neonBlue: "#00E5FF",
  neonPurple: "#7B61FF",
  textPrimary: "#DFF6FF",
};

/* ───────────────── BUTTONS ───────────────── */

const IconButton = ({ action }: { action: HeaderAction }) => (
  <TouchableOpacity
    onPress={action.onPress}
    style={styles.iconBtn}
    activeOpacity={0.8}
  >
    <Image
      source={action.icon}
      style={{
        width: 24,
        height: 24,
        tintColor: action.colorTint,
      }}
    />
    {/* <Text style={styles.iconText}>{action.icon}</Text> */}
  </TouchableOpacity>
);

/* ───────────────── MAIN ───────────────── */

export const AppHeader: React.FC<AppHeaderProps> = ({
  title = "GScanner",
  subtitle,
  variant = "default",
  leftAction,
  rightActions = [],
  scrollY,
}) => {
  const mountAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const shimmerAnim = useRef(new Animated.Value(-1)).current;

  /* ─── Mount animation ─── */
  useEffect(() => {
    Animated.spring(mountAnim, {
      toValue: 1,
      damping: 16,
      stiffness: 180,
      useNativeDriver: true,
    }).start();
  }, []);

  /* ─── Neon pulse animation ─── */
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
      ]),
    ).start();
  }, []);

  /* ─── Shimmer sweep ─── */
  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 3500,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  const titleScale = scrollY
    ? scrollY.interpolate({
        inputRange: [0, 80],
        outputRange: [1, 0.9],
        extrapolate: "clamp",
      })
    : 1;

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.4, 0.9],
  });

  const shimmerTranslate = shimmerAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: [-300, 300],
  });

  return (
    <Animated.View
      style={[
        styles.frame,
        {
          shadowOpacity: glowOpacity,
        },
      ]}
    >
      {/* Gradient Border */}
      <LinearGradient
        colors={["#00E5FF", "#7B61FF"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBorder}
      >
        {/* Glass Container */}
        <Animated.View
          style={[
            styles.container,
            {
              opacity: mountAnim,
              transform: [
                {
                  translateY: mountAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-14, 0],
                  }),
                },
              ],
            },
          ]}
        >
          {/* Background gradient */}
          <LinearGradient
            colors={["#061024", "#081A3A"]}
            style={StyleSheet.absoluteFill}
          />

          {/* Shimmer effect */}

          {/* CONTENT ROW */}
          <View style={styles.row}>
            <View style={styles.side}>
              {leftAction && <IconButton action={leftAction} />}
            </View>

            <Animated.View
              style={[styles.center, { transform: [{ scale: titleScale }] }]}
            >
              <Text style={styles.title}>{title}</Text>
              {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </Animated.View>

            <View style={[styles.side, styles.right]}>
              {rightActions.map((a, i) => (
                <IconButton key={i} action={a} />
              ))}
            </View>
          </View>
        </Animated.View>
      </LinearGradient>
    </Animated.View>
  );
};

/* ───────────────── STYLES ───────────────── */

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#030712",
    zIndex: 100,
  },

  frame: {
    marginHorizontal: 12,
    marginTop: 8,
    borderRadius: 20,
    shadowColor: "#00E5FF",
    shadowRadius: 18,
    elevation: 18,
  },

  gradientBorder: {
    padding: 1.5,
    borderRadius: 20,
  },

  container: {
    height: HEADER_HEIGHT,
    borderRadius: 18,
    overflow: "hidden",
    justifyContent: "center",
    paddingHorizontal: 10,
    backgroundColor: "rgba(5,10,25,0.85)",
  },

  shimmer: {
    position: "absolute",
    width: 120,
    height: "200%",
    backgroundColor: "rgba(255,255,255,0.06)",
    transform: [{ rotate: "25deg" }],
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  side: {
    // width: 80,
    marginInline: 5,
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },

  right: {
    justifyContent: "flex-end",
  },

  center: {
    flex: 1,
    // alignItems: "center",
  },

  title: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.neonBlue,
    letterSpacing: 0.5,
    textShadowColor: "#00E5FF",
    textShadowRadius: 12,
  },

  subtitle: {
    fontSize: 11,
    color: "#8AA0B8",
  },

  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },

  iconText: {
    fontSize: 18,
    color: "#DFF6FF",
  },
});

export default AppHeader;
