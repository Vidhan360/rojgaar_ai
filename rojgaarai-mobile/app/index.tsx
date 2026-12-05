import { useEffect } from "react";
import {
  ActivityIndicator,
  View,
} from "react-native";
import { router } from "expo-router";

import { useAuthStore } from "../src/store/authStore";

export default function Index() {
  const {
    initialize,
    isAuthenticated,
    isLoading,
  } = useAuthStore();

  useEffect(() => {
    initialize();
  }, []);

  useEffect(() => {
    if (isLoading) return;

    if (isAuthenticated) {
      router.replace("/(tabs)/home");
    } else {
      router.replace("/(auth)/login");
    }
  }, [isAuthenticated, isLoading]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ActivityIndicator size="large" />
    </View>
  );
}