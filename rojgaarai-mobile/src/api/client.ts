import axios from "axios";
import { ENV } from "../constants/env";
import { getToken } from "../utils/storage";

export const api = axios.create({
  baseURL: ENV.API_URL,
  timeout: 15000,
});

api.interceptors.request.use(async config => {
  const token = await getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});