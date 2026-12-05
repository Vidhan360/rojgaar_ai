import { api } from "../api/client";

import {
  Application,
  CreateApplication,
} from "../types/application";

export const applicationService = {
  async getApplications(): Promise<
    Application[]
  > {
    const response =
      await api.get(
        "/applications/me"
      );

    return response.data;
  },

  async applyJob(
    data: CreateApplication
  ): Promise<Application> {
    const response =
      await api.post(
        "/applications",
        data
      );

    return response.data;
  },
};