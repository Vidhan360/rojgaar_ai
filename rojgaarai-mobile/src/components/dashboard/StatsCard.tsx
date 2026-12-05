import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

interface Props {
  stats: {
    jobs: number;
    applications: number;
    recommendations: number;
    profileCompletion: number;
  };
}

function Item({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>
        {value}
      </Text>

      <Text style={styles.title}>
        {title}
      </Text>
    </View>
  );
}

export default function StatsGrid({
  stats,
}: Props) {
  return (
    <View style={styles.grid}>
      <Item
        title="Jobs"
        value={stats.jobs}
      />

      <Item
        title="Applications"
        value={stats.applications}
      />

      <Item
        title="AI Matches"
        value={stats.recommendations}
      />

      <Item
        title="Profile %"
        value={
          stats.profileCompletion
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 22,
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 22,
    marginBottom: 14,
    elevation: 4,
  },

  value: {
    fontSize: 30,
    color: "#2563EB",
    fontWeight: "800",
  },

  title: {
    marginTop: 8,
    color: "#64748B",
  },
});