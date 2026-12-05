import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { CandidateProfile } from "../../types/profile";

interface Props {
  profile?: CandidateProfile;
}

export default function ProfileCard({
  profile,
}: Props) {
  if (!profile) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>
        Candidate Profile
      </Text>

      <Text style={styles.headline}>
        {profile.headline || "No headline"}
      </Text>

      <Text style={styles.bio}>
        {profile.bio || "No bio added."}
      </Text>

      <View style={styles.row}>
        <Text style={styles.label}>
          Experience
        </Text>

        <Text style={styles.value}>
          {profile.experience_years} Years
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>
          Preferred Location
        </Text>

        <Text style={styles.value}>
          {profile.preferred_location || "-"}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>
          Expected Salary
        </Text>

        <Text style={styles.value}>
          ₹
          {profile.expected_salary.toLocaleString()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 20,
    elevation: 5,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
  },

  headline: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2563EB",
  },

  bio: {
    marginTop: 8,
    color: "#64748B",
    lineHeight: 22,
  },

  row: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  label: {
    color: "#64748B",
  },

  value: {
    fontWeight: "700",
    color: "#111827",
  },
});