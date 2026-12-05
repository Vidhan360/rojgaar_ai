import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  status: string;
}

const COLORS = {
  Applied: {
    bg: "#DBEAFE",
    text: "#2563EB",
  },
  Shortlisted: {
    bg: "#FEF3C7",
    text: "#B45309",
  },
  Interview: {
    bg: "#EDE9FE",
    text: "#7C3AED",
  },
  Selected: {
    bg: "#DCFCE7",
    text: "#15803D",
  },
  Rejected: {
    bg: "#FEE2E2",
    text: "#DC2626",
  },
};

export default function StatusBadge({
  status,
}: Props) {
  const colors =
    COLORS[status as keyof typeof COLORS] ??
    COLORS.Applied;

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: colors.bg,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: colors.text,
          },
        ]}
      >
        {status}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    alignSelf: "flex-start",
  },

  text: {
    fontWeight: "700",
    fontSize: 13,
  },
});