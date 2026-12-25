import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { CampusProvider } from "../context/CampusContext";

export default function RootLayout() {
  return (
    <>
    <CampusProvider>
      <StatusBar style="light" />
      <Stack
          screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#0A0D14" },
        }}
      >
        <Stack.Screen name="login" />
        <Stack.Screen name="index" />
        <Stack.Screen name="event/[id]" />
      </Stack>
      </CampusProvider>
    </>
  );
}