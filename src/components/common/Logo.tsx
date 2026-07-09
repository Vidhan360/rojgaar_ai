import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { BrainCircuit } from "lucide-react-native";

export default function Logo() {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <BrainCircuit
          size={38}
          color="#FFFFFF"
          strokeWidth={2.5}
        />
      </View>

      <Text style={styles.title}>
        RojgaarAI
      </Text>

      <Text style={styles.subtitle}>
        AI Powered Career Intelligence
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",

    marginBottom: 32,
  },

  iconContainer: {
    width: 82,

    height: 82,

    borderRadius: 41,

    backgroundColor: "#2563EB",

    justifyContent: "center",

    alignItems: "center",

    marginBottom: 18,

    shadowColor: "#2563EB",

    shadowOpacity: 0.35,

    shadowRadius: 24,

    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 12,
  },

  title: {
    fontSize: 34,

    fontWeight: "800",

    color: "#0F172A",
  },

  subtitle: {
    marginTop: 8,

    fontSize: 16,

    color: "#64748B",

    textAlign: "center",
  },
});