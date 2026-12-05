import React, { useCallback } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

import { useDashboard } from "../../hooks/useDashboard";

import GreetingCard from "../../components/dashboard/GreetingCard";
import StatsGrid from "../../components/dashboard/StatsCard";
import ProfileCard from "../../components/dashboard/ProfileCard";
import JobCard from "../../components/dashboard/JobCard";
import LoadingSkeleton from "../../components/dashboard/LoadingSkeleton";

export default function HomeScreen() {
  const {
    user,
    profile,
    jobs,
    stats,
    loading,
    refreshing,
    refresh,
  } = useDashboard();

  const onRefresh = useCallback(async () => {
    await refresh();
  }, [refresh]);

  if (loading) return <LoadingSkeleton />;

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <LinearGradient
        colors={["#F8FAFF", "#EEF4FF", "#FFFFFF"]}
        style={styles.gradient}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }
          contentContainerStyle={styles.content}
        >
          <GreetingCard user={user} />

          <StatsGrid stats={stats} />

          <ProfileCard profile={profile} />

          <View style={styles.quickActions}>
            <Text style={styles.sectionTitle}>
              Quick Overview
            </Text>

            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>
                🚀 Welcome to RojgaarAI
              </Text>

              <Text style={styles.infoText}>
                Explore AI-powered recommendations,
                manage your applications, and keep your
                profile updated to improve your career
                opportunities.
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>
            Latest Jobs
          </Text>

          {jobs.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>
                No Jobs Available
              </Text>

              <Text style={styles.emptySubtitle}>
                Recruiters haven't posted any jobs yet.
              </Text>
            </View>
          ) : (
            jobs.slice(0, 3).map((job) => (
              <JobCard key={job.id} job={job} />
            ))
          )}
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
    paddingBottom: 100,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 14,
    marginTop: 8,
  },

  quickActions: {
    marginBottom: 10,
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  infoTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2563EB",
    marginBottom: 10,
  },

  infoText: {
    color: "#64748B",
    lineHeight: 22,
    fontSize: 15,
  },

  emptyContainer: {
    backgroundColor: "#FFFFFF",
    padding: 30,
    borderRadius: 22,
    alignItems: "center",
    elevation: 4,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
  },

  emptySubtitle: {
    marginTop: 8,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 22,
  },
});