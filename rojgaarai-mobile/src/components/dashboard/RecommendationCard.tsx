import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Recommendation } from "../../types/recommendation";

interface Props {
  item: Recommendation;
}

const ScoreBadge = ({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) => (
  <View style={styles.scoreCard}>
    <Text style={styles.scoreLabel}>{label}</Text>
    <Text style={[styles.scoreValue, { color }]}>
      {Math.round(value)}%
    </Text>
  </View>
);

const SkillChip = ({
  skill,
  backgroundColor,
  textColor,
}: {
  skill: string;
  backgroundColor: string;
  textColor: string;
}) => (
  <View style={[styles.chip, { backgroundColor }]}>
    <Text style={[styles.chipText, { color: textColor }]}>
      {skill}
    </Text>
  </View>
);

export default function RecommendationCard({
  item,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{item.title}</Text>

          <Text style={styles.company}>
            {item.company}
          </Text>
        </View>

        <View style={styles.aiBadge}>
          <Text style={styles.aiBadgeText}>
            AI Match
          </Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.info}>
          📍 {item.location}
        </Text>

        <Text style={styles.info}>
          💼 {item.job_type}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.info}>
          💰 ₹{item.salary_min.toLocaleString()} - ₹
          {item.salary_max.toLocaleString()}
        </Text>

        <Text style={styles.info}>
          👨‍💻 {item.experience_min}-{item.experience_max} yrs
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.scoreRow}>
        <ScoreBadge
          label="Match"
          value={item.match_score}
          color="#2563EB"
        />

        <ScoreBadge
          label="Semantic"
          value={item.semantic_score}
          color="#9333EA"
        />

        <ScoreBadge
          label="Final"
          value={item.final_score}
          color="#16A34A"
        />
      </View>

      <Text style={styles.sectionTitle}>
        Matched Skills
      </Text>

      <View style={styles.chipsContainer}>
        {item.matched_skills.map((skill) => (
          <SkillChip
            key={skill}
            skill={skill}
            backgroundColor="#DCFCE7"
            textColor="#166534"
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>
        Missing Skills
      </Text>

      <View style={styles.chipsContainer}>
        {item.missing_skills.map((skill) => (
          <SkillChip
            key={skill}
            skill={skill}
            backgroundColor="#FEE2E2"
            textColor="#991B1B"
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>
        AI Recommendation
      </Text>

      <Text style={styles.body}>
        {item.recommendation}
      </Text>

      <Text style={styles.sectionTitle}>
        Explainability
      </Text>

      <Text style={styles.body}>
        {item.explanation}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 6,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
  },

  company: {
    marginTop: 5,
    fontSize: 16,
    color: "#2563EB",
    fontWeight: "600",
  },

  aiBadge: {
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },

  aiBadgeText: {
    color: "#2563EB",
    fontWeight: "700",
    fontSize: 12,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
    flexWrap: "wrap",
  },

  info: {
    fontSize: 14,
    color: "#475569",
  },

  divider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 18,
  },

  scoreRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  scoreCard: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    paddingVertical: 14,
    marginHorizontal: 4,
    alignItems: "center",
  },

  scoreLabel: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 6,
  },

  scoreValue: {
    fontSize: 20,
    fontWeight: "800",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 10,
    marginTop: 12,
  },

  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 6,
  },

  chip: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginRight: 8,
    marginBottom: 8,
  },

  chipText: {
    fontWeight: "600",
    fontSize: 13,
  },

  body: {
    color: "#475569",
    lineHeight: 22,
    fontSize: 15,
  },
});