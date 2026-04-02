import "@/global.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  // useEffect(() => {
  //   Font.loadAsync({
  //     "Inter-Regular": require("@/assets/fonts/Inter-Regular.ttf"),
  //     "Inter-Medium": require("@/assets/fonts/Inter-Medium.ttf"),
  //     "Inter-SemiBold": require("@/assets/fonts/Inter-SemiBold.ttf"),
  //     "Inter-Bold": require("@/assets/fonts/Inter-Bold.ttf"),
  //   }).then(() => setLoaded(true));
  // }, []);

  // if (!loaded) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
  // return <Stack screenOptions={{ headerShown: false }} />;
}
