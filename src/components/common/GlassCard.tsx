import React from "react";
import { View, StyleSheet } from "react-native";

export default function GlassCard({
  children,
}: {
  children: React.ReactNode;
}) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(255,255,255,0.75)",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",

    shadowColor: "#2563EB",
    shadowOpacity: 0.2,
    shadowRadius: 30,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 10,
  },
});