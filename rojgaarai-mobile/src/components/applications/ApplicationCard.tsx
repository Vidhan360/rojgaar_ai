import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Application } from "@/types/application";
import StatusBadge from "./StatusBadge";

interface Props {
  application: Application;
}

export default function ApplicationCard({
  application,
}: Props) {
  const job = application.job;

  const appliedDate = new Date(
    application.created_at
  ).toLocaleDateString();

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.company}>
            {job.company}
          </Text>

          <Text style={styles.title}>
            {job.title}
          </Text>
        </View>

        <StatusBadge
          status={application.status}
        />
      </View>

      <View style={styles.divider} />

      <Text style={styles.info}>
        📍 {job.location}
      </Text>

      <Text style={styles.info}>
        💰 ₹
        {job.salary_min.toLocaleString()} -
        ₹
        {job.salary_max.toLocaleString()}
      </Text>

      <Text style={styles.info}>
        👨‍💻 {job.experience_min} -{" "}
        {job.experience_max} Years
      </Text>

      <Text style={styles.info}>
        💼 {job.job_type}
      </Text>

      <View style={styles.bottomRow}>
        <Text style={styles.date}>
          Applied on {appliedDate}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,

    shadowColor: "#000",

    shadowOpacity: 0.08,

    shadowRadius: 10,

    shadowOffset: {
      width: 0,
      height: 6,
    },

    elevation: 5,
  },

  topRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "flex-start",
  },

  company: {
    color: "#2563EB",

    fontWeight: "700",

    fontSize: 15,
  },

  title: {
    marginTop: 5,

    fontSize: 20,

    fontWeight: "800",

    color: "#0F172A",
  },

  divider: {
    height: 1,

    backgroundColor: "#E2E8F0",

    marginVertical: 16,
  },

  info: {
    fontSize: 15,

    color: "#475569",

    marginBottom: 10,
  },

  bottomRow: {
    marginTop: 10,

    borderTopWidth: 1,

    borderTopColor: "#F1F5F9",

    paddingTop: 14,
  },

  date: {
    color: "#64748B",

    fontWeight: "600",
  },
});