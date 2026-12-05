import { create } from "zustand";

import {
  getToken,
  saveToken,
  removeToken,
} from "../utils/storage";

import { User } from "../types/auth";

interface AuthState {
  token: string | null;

  user: User | null;

  isAuthenticated: boolean;

  isLoading: boolean;

  initialize: () => Promise<void>;

  login: (
    token: string,
    user: User
  ) => Promise<void>;

  logout: () => Promise<void>;
}

export const useAuthStore =
  create<AuthState>((set) => ({
    token: null,

    user: null,

    isAuthenticated: false,

    isLoading: true,

    initialize: async () => {
      const token = await getToken();

      if (!token) {
        set({
          isLoading: false,
        });

        return;
      }

      set({
        token,
        isAuthenticated: true,
        isLoading: false,
      });
    },

    login: async (token, user) => {
      await saveToken(token);

      set({
        token,

        user,

        isAuthenticated: true,
      });
    },

    logout: async () => {
      await removeToken();

      set({
        token: null,

        user: null,

        isAuthenticated: false,
      });
    },
  }));