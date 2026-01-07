import { apiClient } from "../axios/client";
import { GetUserPostByIdReq } from "../types/request";
import { ApiSuccessResponse, GetUserResponse } from "../types/response";

export const userService = {
  getAllUsersPost: async () => {
    const response = await apiClient.get<ApiSuccessResponse<GetUserResponse[]>>(
      "/todos"
    );
    console.log("Response in service 1:", response);
    return response;
  },
  getUserPost: async (payload: GetUserPostByIdReq) => {
    const response = await apiClient.get<ApiSuccessResponse<GetUserResponse>>(
      `/todos/${payload.id}`,
      {
        skipAuth: false,
      }
    );
    console.log("Response in service 2:", response);
    return response;
  },
};
