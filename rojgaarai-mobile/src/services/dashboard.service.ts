import { api } from "../api/client";
import {
  DashboardUser,
  Job,
  Recommendation,
} from "../types/dashboard";

export const dashboardService = {
  async getUser(): Promise<DashboardUser> {
    const response = await api.get("/users/me");
    return response.data;
  },

  async getJobs(): Promise<Job[]> {
    const response = await api.get("/jobs");
    return response.data;
  },

  async getRecommendations(): Promise<
    Recommendation[]
  > {
    const response = await api.get(
      "/recommendations"
    );

    return response.data;
  },
};