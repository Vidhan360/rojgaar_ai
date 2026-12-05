import { useState } from "react";

import { authService } from "../services/auth.service";
import { useAuthStore } from "../store/authStore";
import { saveToken } from "../utils/storage";

export function useAuth() {
  const [loading, setLoading] = useState(false);

  const auth = useAuthStore();

  async function login(
    username: string,
    password: string
  ) {
    try {
      setLoading(true);

      // Login
      const result = await authService.login({
        username,
        password,
      });

      // Save token FIRST
      await saveToken(result.access_token);

      // Now this request will include Authorization header
      const user = await authService.getCurrentUser();

      // Update Zustand
      await auth.login(result.access_token, user);

      return true;
    } catch (error: any) {
      console.log("===== LOGIN ERROR =====");
      console.log("Status:", error.response?.status);
      console.log("Data:", error.response?.data);
      console.log("Message:", error.message);

      return false;
    } finally {
      setLoading(false);
    }
  }

  return {
    login,
    logout: auth.logout,
    loading,
  };
}