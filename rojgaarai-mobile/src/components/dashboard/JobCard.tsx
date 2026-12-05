import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Job } from "../../types/job";

interface Props {
  job: Job;
}

export default function JobCard({
  job,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        {job.title}
      </Text>

      <Text style={styles.company}>
        {job.company}
      </Text>

      <Text style={styles.location}>
        📍 {job.location}
      </Text>

      <Text style={styles.salary}>
        ₹{job.salary_min.toLocaleString()}
        {" - "}
        ₹{job.salary_max.toLocaleString()}
      </Text>

      <Text style={styles.skills}>
        {job.required_skills.join(
          " • "
        )}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 22,
    marginBottom: 16,
    elevation: 4,
  },

  title: {
    fontWeight: "700",
    fontSize: 20,
    color: "#111827",
  },

  company: {
    color: "#2563EB",
    marginTop: 6,
    fontWeight: "600",
  },

  location: {
    color: "#64748B",
    marginTop: 6,
  },

  salary: {
    marginTop: 12,
    color: "#16A34A",
    fontWeight: "700",
  },

  skills: {
    marginTop: 12,
    color: "#475569",
    lineHeight: 22,
  },
});