import { api } from "../api/client";

import { Recommendation } from "../types/recommendation";

export const recommendationService = {
  async getRecommendations(): Promise<
    Recommendation[]
  > {
    const response = await api.get(
      "/recommendations"
    );

    return response.data;
  },
};