// utils/axiosInstance.ts
import { BASE_URL } from "@/data/constants";
import { Paths } from "@/data/paths";
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Inject token before request
axiosInstance.interceptors.request.use(
  async (config: AxiosRequestConfig): Promise<AxiosRequestConfig> => {
    const token = await SecureStore.getItemAsync("token");
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Handle 401 errors globally
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      console.log("🔐 401 Unauthorized – redirecting to login");

      // Remove stored token
      await SecureStore.deleteItemAsync("token");
      await SecureStore.deleteItemAsync("fcmToken");
      router.replace(Paths.LoginScreen); // or '/(auth)/login' depending on your folder setup

      return Promise.reject(new Error("Unauthorized"));
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
