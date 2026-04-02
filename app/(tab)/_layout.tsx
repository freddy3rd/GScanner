import { tabs } from "@/constants/data";
import { LinearGradient } from "expo-linear-gradient";
import { Tabs } from "expo-router";
import { Image, StyleSheet, View } from "react-native";

const TabLayout = () => (
  <Tabs
    screenOptions={{
      headerShown: false,
      tabBarShowLabel: true,
      tabBarActiveTintColor: "#00e5ff",
      tabBarInactiveTintColor: "#5a6a8a",
      tabBarLabelStyle: {
        fontSize: 10,
        fontWeight: "600",
        letterSpacing: 0.5,
        marginTop: 2,
      },
      tabBarStyle: {
        borderTopColor: "#1a2240",
        borderTopWidth: 1,
        backgroundColor: "#0d112a",
        elevation: 0,
        height: 70,
        paddingBottom: 10,
        paddingTop: 6,
      },
    }}
  >
    {tabs.map((tab, index) => {
      const isCenter = index === Math.floor(tabs.length / 2);

      return (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, size, focused }) =>
              isCenter ? (
                <LinearGradient
                  // Light Blue to Soft Purple
                  colors={["#8ae6fb", "#a78bfa"]}
                  // Setting start/end to diagonals creates that soft, offset look from the screenshot
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.centerIconWrapper}
                >
                  {/* <View > */}
                  {/* <View style={styles.centerIconGlow} /> */}
                  <Image
                    source={tab.icon}
                    resizeMode="contain"
                    style={{
                      width: size + 4,
                      height: size + 4,
                      tintColor: "#000000",
                    }}
                  />
                </LinearGradient>
              ) : (
                // </View>
                <View style={styles.regularIconWrapper}>
                  <Image
                    source={tab.icon}
                    resizeMode="contain"
                    style={{ width: size, height: size, tintColor: color }}
                  />
                  {focused && <View style={styles.activeDot} />}
                </View>
              ),
            tabBarLabel: isCenter ? () => null : undefined,
          }}
        />
      );
    })}
  </Tabs>
);

const styles = StyleSheet.create({
  regularIconWrapper: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#00e5ff",
    marginTop: 2,
  },
  centerIconWrapper: {
    width: 58,
    height: 58,
    borderRadius: 29,

    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20, // lifts it above the tab bar
    // shadowColor: "#a78bfa",
    // shadowOffset: { width: 0, height: 0 },
    // shadowOpacity: 0.8,
    // shadowRadius: 14,
    elevation: 12,
  },
  centerIconGlow: {
    position: "absolute",
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "rgba(167, 139, 250, 0.4)",
  },
});

export default TabLayout;
