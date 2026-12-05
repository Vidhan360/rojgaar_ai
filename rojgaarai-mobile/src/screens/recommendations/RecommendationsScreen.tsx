import React, { useCallback } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

import { useRecommendations } from "@/hooks/useRecommendations";

import RecommendationCard from "@/components/dashboard/RecommendationCard";
import SkillGapCard from "@/components/dashboard/SkillGapCard";
import RoadmapCard from "@/components/dashboard/RoadmapCard";
import LoadingSkeleton from "@/components/dashboard/LoadingSkeleton";

export default function RecommendationsScreen() {
  const {
    data: recommendations = [],
    isLoading,
    isFetching,
    refetch,
    error,
  } = useRecommendations();

  const onRefresh = useCallback(async () => {
    await refetch();
  }, [refetch]);

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <LinearGradient
        colors={["#F8FAFF", "#EEF4FF", "#FFFFFF"]}
        style={styles.gradient}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={isFetching}
              onRefresh={onRefresh}
            />
          }
        >
          <View style={styles.header}>
            <Text style={styles.title}>
              AI Recommendations
            </Text>

            <Text style={styles.subtitle}>
              Personalized recommendations generated
              using skill matching, semantic similarity
              and explainable AI.
            </Text>
          </View>

          {!!error && (
            <View style={styles.errorCard}>
              <Text style={styles.errorTitle}>
                Failed to load recommendations
              </Text>

              <Text style={styles.errorSubtitle}>
                Pull down to try again.
              </Text>
            </View>
          )}

          {!error && recommendations.length === 0 && (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>
                No Recommendations Yet
              </Text>

              <Text style={styles.emptySubtitle}>
                Complete your candidate profile to
                receive AI-powered job recommendations.
              </Text>
            </View>
          )}

          {recommendations.map((item) => (
            <View
              key={item.job_id}
              style={styles.section}
            >
              <RecommendationCard item={item} />

              <Text style={styles.sectionTitle}>
                Skill Gap Analysis
              </Text>

              <SkillGapCard
                critical={item.skill_gap.critical}
                optional={item.skill_gap.optional}
              />

              <Text style={styles.sectionTitle}>
                Learning Roadmap
              </Text>

              <RoadmapCard
                roadmap={item.learning_roadmap}
              />
            </View>
          ))}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  gradient: {
    flex: 1,
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },

  header: {
    marginBottom: 22,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#0F172A",
  },

  subtitle: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: "#64748B",
  },

  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    marginTop: 18,
    marginBottom: 12,
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 30,
    alignItems: "center",
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
  },

  emptySubtitle: {
    marginTop: 8,
    textAlign: "center",
    color: "#64748B",
    lineHeight: 22,
  },

  errorCard: {
    backgroundColor: "#FEE2E2",
    borderRadius: 24,
    padding: 24,
  },

  errorTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#991B1B",
  },

  errorSubtitle: {
    marginTop: 8,
    color: "#B91C1C",
  },
});