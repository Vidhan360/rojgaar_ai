import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { User } from "../../types/auth";

interface Props {
  user: User | null;
}

export default function GreetingCard({
  user,
}: Props) {
  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 17)
    greeting = "Good Afternoon";

  return (
    <LinearGradient
      colors={["#2563EB", "#4F46E5"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Text style={styles.greeting}>
        {greeting} 👋
      </Text>

      <Text style={styles.name}>
        {user?.full_name}
      </Text>

      <View style={styles.badge}>
        <Text style={styles.role}>
          {user?.role.toUpperCase()}
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    borderRadius: 24,
    marginBottom: 20,
  },

  greeting: {
    color: "#DBEAFE",
    fontSize: 16,
  },

  name: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 30,
    marginTop: 8,
  },

  badge: {
    marginTop: 18,
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.18)",
  },

  role: {
    color: "#fff",
    fontWeight: "700",
    letterSpacing: 1,
  },
});