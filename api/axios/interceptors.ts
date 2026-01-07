// api/axios/interceptors.ts
import { InternalAxiosRequestConfig, AxiosError } from "axios";
import { apiClient } from "./client";
import { ApiError, ApiErrorResponse } from "../types/response";
import { getToken, onAuthError, refreshToken } from "../utils";

// Request interceptor
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // This check works for GET, POST, PUT, DELETE, PATCH - ALL methods
    if (!config.skipAuth) {
      const token = getToken();
      if (token) config.headers.Authorization = `Bearer ${token}`;
    }

    if (__DEV__) {
      config.metadata = { startTime: Date.now() };
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    if (__DEV__ && response.config.metadata) {
      const duration = Date.now() - response.config.metadata.startTime;
      console.log(
        `[API] ${response.config.method?.toUpperCase()} ${
          response.config.url
        } - ${duration}ms`
      );
    }
    return response;
  },
  async (error: AxiosError<ApiErrorResponse>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig;

    // Handle 401 and refresh token
    if (error.response?.status === 401 && !originalRequest?._retry) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshToken();
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
        }
        return apiClient(originalRequest);
      } catch {
        onAuthError(); // Clear auth state, redirect to login
        return Promise.reject(error);
      }
    }

    // Normalize error format
    const apiError: ApiError = {
      message:
        error.response?.data?.message || error.message || "An error occurred",
      status: error.response?.status,
      code: error.response?.data?.code,
      details: error.response?.data?.details,
    };

    return Promise.reject(apiError);
  }
);
