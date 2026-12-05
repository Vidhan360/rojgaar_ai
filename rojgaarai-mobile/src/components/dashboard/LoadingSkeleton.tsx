import React from "react";
import {
  StyleSheet,
  View,
} from "react-native";

export default function LoadingSkeleton() {
  return (
    <View style={styles.container}>
      <View style={styles.hero} />

      <View style={styles.grid}>
        <View style={styles.small} />
        <View style={styles.small} />
        <View style={styles.small} />
        <View style={styles.small} />
      </View>

      <View style={styles.large} />

      <View style={styles.large} />

      <View style={styles.large} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  hero: {
    height: 150,
    borderRadius: 24,
    backgroundColor: "#E5E7EB",
    marginBottom: 20,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  small: {
    width: "48%",
    height: 100,
    borderRadius: 20,
    backgroundColor: "#E5E7EB",
    marginBottom: 16,
  },

  large: {
    height: 140,
    borderRadius: 20,
    backgroundColor: "#E5E7EB",
    marginBottom: 18,
  },
});