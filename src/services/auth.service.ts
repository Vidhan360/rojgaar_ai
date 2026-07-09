import { api } from "../api/client";
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  User,
} from "../types/auth";

export const authService = {
  async login(
    credentials: LoginRequest
  ): Promise<LoginResponse> {
    const form = new URLSearchParams();

    form.append("username", credentials.username);
    form.append("password", credentials.password);

    const response = await api.post(
      "/auth/login",
      form.toString(),
      {
        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded",
        },
      }
    );

    return response.data;
  },

  async register(data: RegisterRequest): Promise<User> {
    const response = await api.post(
      "/auth/register",
      data
    );

    return response.data;
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get("/users/me");

    return response.data;
  },
};