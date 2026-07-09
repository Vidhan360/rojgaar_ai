import "../global.css";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import QueryProvider from "@/providers/QueryProvider";

export default function RootLayout() {
  return (
    <QueryProvider>
      <StatusBar style="dark" />

      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      />
    </QueryProvider>
  );
}