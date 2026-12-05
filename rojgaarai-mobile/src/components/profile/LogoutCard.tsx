import React from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
} from "react-native";
import { router } from "expo-router";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react-native";

import GlassCard from "@/components/common/GlassCard";
import { useAuthStore } from "@/store/authStore";

export default function LogoutCard() {
  const logout = useAuthStore(
    (state) => state.logout
  );

  const queryClient =
    useQueryClient();

  function handleLogout() {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              await logout();

              queryClient.clear();

              router.replace(
                "/(auth)/login"
              );
            } catch (error) {
              console.error(error);

              Alert.alert(
                "Logout Failed",
                "Something went wrong while logging out."
              );
            }
          },
        },
      ]
    );
  }

  return (
    <GlassCard>
      <Text style={styles.title}>
        Account
      </Text>

      <Pressable
        style={styles.button}
        onPress={handleLogout}
      >
        <LogOut
          size={20}
          color="#FFFFFF"
        />

        <Text style={styles.text}>
          Logout
        </Text>
      </Pressable>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 20,
  },

  button: {
    height: 56,
    borderRadius: 18,
    backgroundColor: "#EF4444",

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#EF4444",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 6,
    },

    elevation: 8,
  },

  text: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    marginLeft: 10,
  },
});