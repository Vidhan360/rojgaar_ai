import React from "react";
import { View, StyleSheet } from "react-native";

interface Props {
  children: React.ReactNode;
}

export default function GlassPanel({
  children,
}: Props) {
  return (
    <View style={styles.container}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 28,

    padding: 24,

    backgroundColor: "rgba(255,255,255,0.75)",

    borderWidth: 1,

    borderColor: "rgba(255,255,255,0.45)",

    shadowColor: "#2563EB",

    shadowOpacity: 0.18,

    shadowRadius: 30,

    shadowOffset: {
      width: 0,
      height: 12,
    },

    elevation: 12,
  },
});