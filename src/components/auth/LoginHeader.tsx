import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  FadeInDown,
} from "react-native-reanimated";

import Logo from "../common/Logo";

export default function LoginHeader() {
  return (
    <Animated.View
      entering={FadeInDown.duration(700)}
      style={styles.container}
    >
      <Logo />

      <Text style={styles.title}>
        Welcome Back
      </Text>

      <Text style={styles.subtitle}>
        Continue your AI powered career journey.
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",

    marginBottom: 40,
  },

  title: {
    marginTop: 20,

    fontSize: 30,

    fontWeight: "800",

    color: "#0F172A",
  },

  subtitle: {
    marginTop: 10,

    fontSize: 15,

    color: "#64748B",

    textAlign: "center",

    lineHeight: 22,
  },
});