import { api } from "../api/client";

import {
  CandidateProfile,
  CandidateProfileCreate,
  CandidateProfileUpdate,
} from "../types/profile";

export const profileService = {
  async getProfile(): Promise<CandidateProfile> {
    const response =
      await api.get(
        "/candidate-profile/me"
      );

    return response.data;
  },

  async createProfile(
    data: CandidateProfileCreate
  ): Promise<CandidateProfile> {
    const response =
      await api.post(
        "/candidate-profile/me",
        data
      );

    return response.data;
  },

  async updateProfile(
    data: CandidateProfileUpdate
  ): Promise<CandidateProfile> {
    const response =
      await api.put(
        "/candidate-profile/me",
        data
      );

    return response.data;
  },
};