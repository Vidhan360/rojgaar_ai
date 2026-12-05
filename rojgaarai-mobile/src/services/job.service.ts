import { api } from "../api/client";

import {
  Job,
  CreateJobRequest,
  UpdateJobRequest,
} from "../types/job";

export const jobService = {
  async getAllJobs(): Promise<Job[]> {
    const response = await api.get("/jobs");
    return response.data;
  },

  async getJobById(id: number): Promise<Job> {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  },

  async searchJobs(query: string): Promise<Job[]> {
    const response = await api.get("/jobs/search", {
      params: {
        query,
      },
    });

    return response.data;
  },

  async createJob(
    data: CreateJobRequest
  ): Promise<Job> {
    const response = await api.post(
      "/jobs",
      data
    );

    return response.data;
  },

  async updateJob(
    id: number,
    data: UpdateJobRequest
  ): Promise<Job> {
    const response = await api.put(
      `/jobs/${id}`,
      data
    );

    return response.data;
  },

  async deleteJob(id: number): Promise<void> {
    await api.delete(`/jobs/${id}`);
  },
};