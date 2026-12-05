import { useQuery } from "@tanstack/react-query";

import { recommendationService } from "../services/recommendation.service";

export function useRecommendations() {
  return useQuery({
    queryKey: ["recommendations"],

    queryFn: () =>
      recommendationService.getRecommendations(),

    staleTime: 1000 * 60 * 5,

    retry: 2,
  });
}