import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import GlassCard from "@/components/common/GlassCard";

interface Props {
  title: string;
  items: string[];
}

export default function ProjectSection({
  title,
  items,
}: Props) {
  return (
    <GlassCard>
      <Text style={styles.title}>
        {title}
      </Text>

      {items.length === 0 ? (
        <Text style={styles.empty}>
          Nothing added yet.
        </Text>
      ) : (
        items.map((item, index) => (
          <View
            key={`${item}-${index}`}
            style={styles.item}
          >
            <View style={styles.dot} />

            <Text style={styles.text}>
              {item}
            </Text>
          </View>
        ))
      )}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 18,
  },

  empty: {
    color: "#64748B",
    fontSize: 15,
  },

  item: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 14,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2563EB",
    marginTop: 7,
    marginRight: 12,
  },

  text: {
    flex: 1,
    fontSize: 15,
    color: "#334155",
    lineHeight: 22,
  },
});