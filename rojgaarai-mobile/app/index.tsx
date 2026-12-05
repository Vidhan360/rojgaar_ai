import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { router } from "expo-router";

import { getToken } from "../src/utils/storage";
import { useAuthStore } from "../src/store/authStore";

export default function Index() {
  const initialize = useAuthStore(
    (state) => state.initialize
  );

  useEffect(() => {
    async function start() {
      await initialize();

      const token = await getToken();

      if (token) {
        router.replace("/(tabs)/home");
      } else {
        router.replace("/(auth)/login");
      }
    }

    start();
  }, []);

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