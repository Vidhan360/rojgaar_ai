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

import { useApplications } from "@/hooks/useApplications";

import ApplicationCard from "@/components/applications/ApplicationCard";
import LoadingSkeleton from "@/components/dashboard/LoadingSkeleton";

export default function ApplicationsScreen() {
  const {
    data: applications = [],
    isLoading,
    isFetching,
    refetch,
    error,
  } = useApplications();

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
              My Applications
            </Text>

            <Text style={styles.subtitle}>
              Track all your job applications and monitor
              their latest status.
            </Text>
          </View>

          {!!error && (
            <View style={styles.errorCard}>
              <Text style={styles.errorTitle}>
                Unable to load applications
              </Text>

              <Text style={styles.errorSubtitle}>
                Pull down to try again.
              </Text>
            </View>
          )}

          {!error && applications.length === 0 && (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyEmoji}>
                📄
              </Text>

              <Text style={styles.emptyTitle}>
                No Applications Yet
              </Text>

              <Text style={styles.emptySubtitle}>
                Start applying for jobs and your
                applications will appear here.
              </Text>
            </View>
          )}

          {!error &&
            applications.map((application) => (
              <ApplicationCard
                key={application.id}
                application={application}
              />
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
    marginBottom: 24,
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

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyEmoji: {
    fontSize: 42,
    marginBottom: 14,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
  },

  emptySubtitle: {
    marginTop: 10,
    textAlign: "center",
    color: "#64748B",
    lineHeight: 22,
    fontSize: 15,
  },

  errorCard: {
    backgroundColor: "#FEE2E2",
    borderRadius: 22,
    padding: 24,
  },

  errorTitle: {
    color: "#991B1B",
    fontWeight: "700",
    fontSize: 18,
  },

  errorSubtitle: {
    marginTop: 8,
    color: "#B91C1C",
  },
});