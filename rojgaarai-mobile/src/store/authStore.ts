import { create } from "zustand";

import {
  getToken,
  saveToken,
  removeToken,
} from "../utils/storage";

import { User } from "../types/auth";
import { authService } from "../services/auth.service";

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
      try {
        const token = await getToken();

        if (!token) {
          set({
            token: null,
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });

          return;
        }

        // Verify token by fetching current user
        const user =
          await authService.getCurrentUser();

        set({
          token,
          user,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch (error) {
        // Invalid or expired token
        await removeToken();

        set({
          token: null,
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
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