import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { TravelProvider } from "../components/travel-store";
import "../global.css";

export default function RootLayout() {
  return (
    <TravelProvider>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: "#0B1011",
          },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="hotel/[id]" />
      </Stack>
    </TravelProvider>
  );
}
