import { useMemo } from "react";

import { useAuthStore } from "../store/authStore";

import { useJobs } from "./useJobs";
import { useProfile } from "./useProfile";
import { useApplications } from "./useApplications";
import { useRecommendations } from "./useRecommendations";

export function useDashboard() {
  const user = useAuthStore(
    (state) => state.user
  );

  const jobsQuery = useJobs();

  const profileQuery = useProfile();

  const applicationsQuery =
    useApplications();

  const recommendationQuery =
    useRecommendations();

  const loading =
    jobsQuery.isLoading ||
    profileQuery.isLoading ||
    applicationsQuery.isLoading ||
    recommendationQuery.isLoading;

  const refreshing =
    jobsQuery.isRefetching ||
    profileQuery.isRefetching ||
    applicationsQuery.isRefetching ||
    recommendationQuery.isRefetching;

  async function refresh() {
    await Promise.all([
      jobsQuery.refetch(),
      profileQuery.refetch(),
      applicationsQuery.refetch(),
      recommendationQuery.refetch(),
    ]);
  }

  const stats = useMemo(() => {
    return {
      jobs: jobsQuery.data?.length ?? 0,

      applications:
        applicationsQuery.data?.length ?? 0,

      recommendations:
        recommendationQuery.data?.length ??
        0,

      profileCompletion:
        profileQuery.data
          ? Math.round(
              [
                profileQuery.data.headline,
                profileQuery.data.bio,
                profileQuery.data.skills
                  .length,
                profileQuery.data
                  .education,
                profileQuery.data
                  .projects.length,
                profileQuery.data
                  .certifications.length,
              ].filter(Boolean).length *
                100 /
                6
            )
          : 0,
    };
  }, [
    jobsQuery.data,
    applicationsQuery.data,
    recommendationQuery.data,
    profileQuery.data,
  ]);

  return {
    user,

    jobs:
      jobsQuery.data ?? [],

    profile:
      profileQuery.data,

    applications:
      applicationsQuery.data ??
      [],

    recommendations:
      recommendationQuery.data ??
      [],

    stats,

    loading,

    refreshing,

    refresh,
  };
}