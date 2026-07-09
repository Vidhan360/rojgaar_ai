import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

interface RoadmapItem {
  priority: number;
  skill: string;
  estimated_days: number;
}

interface Props {
  roadmap: RoadmapItem[];
}

export default function RoadmapCard({
  roadmap,
}: Props) {
  if (!roadmap || roadmap.length === 0) {
    return null;
  }

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>
        Learning Roadmap
      </Text>

      {roadmap.map((item) => (
        <View
          key={item.priority}
          style={styles.row}
        >
          <View style={styles.circle}>
            <Text style={styles.circleText}>
              {item.priority}
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.skill}>
              {item.skill}
            </Text>

            <Text style={styles.days}>
              {item.estimated_days} Days
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,
    elevation: 4,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 18,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  circle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  circleText: {
    color: "#fff",
    fontWeight: "700",
  },

  skill: {
    fontWeight: "600",
    fontSize: 16,
  },

  days: {
    color: "#64748B",
    marginTop: 2,
  },
});