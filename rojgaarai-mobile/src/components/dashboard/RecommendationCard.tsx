import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Recommendation } from "../../types/recommendation";

interface Props {
  item: Recommendation;
}

export default function RecommendationCard({
  item,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        {item.title}
      </Text>

      <Text style={styles.company}>
        {item.company}
      </Text>

      <Text style={styles.score}>
        Final Score : {item.final_score}%
      </Text>

      <Text style={styles.semantic}>
        Semantic : {item.semantic_score}%
      </Text>

      <Text style={styles.recommendation}>
        {item.recommendation}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#EEF4FF",
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
  },

  company: {
    color: "#2563EB",
    marginTop: 6,
  },

  score: {
    marginTop: 14,
    fontWeight: "700",
    color: "#16A34A",
  },

  semantic: {
    marginTop: 4,
    color: "#64748B",
  },

  recommendation: {
    marginTop: 12,
    fontWeight: "700",
  },
});