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
import RecommendationCard from "../../components/dashboard/RecommendationCard";
import SkillGapCard from "../../components/dashboard/SkillGapCard";
import RoadmapCard from "../../components/dashboard/RoadmapCard";
import JobCard from "../../components/dashboard/JobCard";
import LoadingSkeleton from "../../components/dashboard/LoadingSkeleton";

export default function HomeScreen() {
  const {
    user,
    profile,
    jobs,
    recommendations,
    stats,
    loading,
    refreshing,
    refresh,
  } = useDashboard();

  const onRefresh = useCallback(async () => {
    await refresh();
  }, [refresh]);

  if (loading) return <LoadingSkeleton />;

  const bestRecommendation =
    recommendations.length > 0 ? recommendations[0] : null;

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <LinearGradient colors={["#F8FAFF","#EEF4FF","#FFFFFF"]} style={styles.gradient}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={styles.content}
        >
          <GreetingCard user={user} />
          <StatsGrid stats={stats} />
          <ProfileCard profile={profile} />

          {bestRecommendation && (
            <>
              <Text style={styles.sectionTitle}>AI Recommendation</Text>
              <RecommendationCard item={bestRecommendation} />

              <Text style={styles.sectionTitle}>Skill Gap Analysis</Text>
              <SkillGapCard
                critical={bestRecommendation.skill_gap.critical}
                optional={bestRecommendation.skill_gap.optional}
              />

              <Text style={styles.sectionTitle}>Learning Roadmap</Text>
              <RoadmapCard roadmap={bestRecommendation.learning_roadmap} />
            </>
          )}

          <Text style={styles.sectionTitle}>Latest Jobs</Text>

          {jobs.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>No Jobs Available</Text>
              <Text style={styles.emptySubtitle}>
                Recruiters haven't posted any jobs yet.
              </Text>
            </View>
          ) : (
            jobs.slice(0,5).map(job => <JobCard key={job.id} job={job} />)
          )}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:"#F8FAFC"},
  gradient:{flex:1},
  content:{padding:20,paddingBottom:100},
  sectionTitle:{
    fontSize:22,
    fontWeight:"700",
    color:"#0F172A",
    marginTop:8,
    marginBottom:14
  },
  emptyContainer:{
    backgroundColor:"#FFFFFF",
    padding:30,
    borderRadius:22,
    alignItems:"center",
    justifyContent:"center",
    elevation:4,
    marginBottom:20
  },
  emptyTitle:{
    fontSize:18,
    fontWeight:"700",
    color:"#0F172A"
  },
  emptySubtitle:{
    marginTop:8,
    color:"#64748B",
    textAlign:"center",
    lineHeight:22
  }
});
