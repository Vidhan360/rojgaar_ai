import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import GlassCard from "@/components/common/GlassCard";
import { CandidateProfile } from "@/types/profile";

interface Props {
  profile: CandidateProfile;
}

function Row({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>

      <Text style={styles.value}>
        {value || "-"}
      </Text>
    </View>
  );
}

export default function InfoCard({
  profile,
}: Props) {
  return (
    <GlassCard>
      <Text style={styles.title}>
        Profile Information
      </Text>

      <Row
        label="Education"
        value={profile.education}
      />

      <Row
        label="Experience"
        value={`${profile.experience_years} Years`}
      />

      <Row
        label="Preferred Location"
        value={profile.preferred_location}
      />

      <Row
        label="Expected Salary"
        value={
          profile.expected_salary
            ? `₹${profile.expected_salary.toLocaleString()}`
            : "-"
        }
      />
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 20,
  },

  row: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },

  label: {
    color: "#64748B",
    fontSize: 13,
    marginBottom: 6,
  },

  value: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "600",
  },
});