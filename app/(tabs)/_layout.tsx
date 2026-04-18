import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#F7D89E",
        tabBarInactiveTintColor: "#827A6B",
        tabBarStyle: {
          backgroundColor: "#151A1B",
          borderTopColor: "rgba(255,255,255,0.08)",
          height: 82,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          paddingBottom: 8,
        },
        sceneStyle: {
          backgroundColor: "#0B1011",
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons color={color} name="compass-outline" size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color, size }) => (
            <Ionicons color={color} name="earth-outline" size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="trips"
        options={{
          title: "Trips",
          tabBarIcon: ({ color, size }) => (
            <Ionicons color={color} name="bag-handle-outline" size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
