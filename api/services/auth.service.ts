import { apiClient } from "../axios/client";
import { ENDPOINTS } from "../endpoints";
import { LoginRequest, RegisterRequest } from "../types/request";
import { ApiSuccessResponse, LoginResponse } from "../types/response";

export const authService = {
  login: async (payload: LoginRequest) => {
    const { data } = await apiClient.post<ApiSuccessResponse<LoginResponse>>(
      ENDPOINTS.AUTH.LOGIN,
      payload
    );
    return data.data;
  },

  register: async (payload: RegisterRequest) => {
    const { data } = await apiClient.post<ApiSuccessResponse<null>>(
      ENDPOINTS.AUTH.REGISTER,
      payload
    );
    return data.data;
  },

  refreshToken: async (refreshToken: string) => {
    const { data } = await apiClient.post<
      ApiSuccessResponse<{ token: string }>
    >(ENDPOINTS.AUTH.REFRESH, { refreshToken });
    return data.data?.token;
  },
};
