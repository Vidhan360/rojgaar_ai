import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import GlassCard from "@/components/common/GlassCard";

interface Props {
  skills: string[];
}

export default function SkillSection({
  skills,
}: Props) {
  return (
    <GlassCard>
      <Text style={styles.title}>
        Skills
      </Text>

      {skills.length === 0 ? (
        <Text style={styles.empty}>
          No skills added yet.
        </Text>
      ) : (
        <View style={styles.container}>
          {skills.map((skill, index) => (
            <View
              key={`${skill}-${index}`}
              style={styles.chip}
            >
              <Text style={styles.chipText}>
                {skill}
              </Text>
            </View>
          ))}
        </View>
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

  container: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  chip: {
    backgroundColor: "#EEF4FF",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#DBEAFE",
  },

  chipText: {
    color: "#2563EB",
    fontWeight: "700",
    fontSize: 13,
  },
});