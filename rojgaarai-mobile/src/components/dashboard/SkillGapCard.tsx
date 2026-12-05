import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

interface Props {
  critical: string[];
  optional: string[];
}

export default function SkillGapCard({
  critical,
  optional,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>
        Skill Gap
      </Text>

      <Text style={styles.label}>
        Critical
      </Text>

      <Text style={styles.value}>
        {critical.length
          ? critical.join(", ")
          : "None"}
      </Text>

      <Text
        style={[
          styles.label,
          { marginTop: 14 },
        ]}
      >
        Optional
      </Text>

      <Text style={styles.value}>
        {optional.length
          ? optional.join(", ")
          : "None"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
    elevation: 4,
  },

  heading: {
    fontWeight: "700",
    fontSize: 18,
    marginBottom: 16,
  },

  label: {
    color: "#DC2626",
    fontWeight: "700",
  },

  value: {
    marginTop: 6,
    color: "#475569",
  },
});