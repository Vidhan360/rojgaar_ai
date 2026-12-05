import { useState } from "react";

import { authService } from "../services/auth.service";

export function useRegister() {
  const [loading, setLoading] = useState(false);

  async function register(
    full_name: string,
    email: string,
    password: string
  ) {
    try {
      setLoading(true);

      await authService.register({
        full_name,
        email,
        password,
      });

      return true;
    } catch (error: any) {
      console.log(error.response?.data);

      return false;
    } finally {
      setLoading(false);
    }
  }

  return {
    register,
    loading,
  };
}