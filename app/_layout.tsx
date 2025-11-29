import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { darkTheme } from "./theme/darkTheme";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: darkTheme.background },
        }}
      />
    </>
  );
}
