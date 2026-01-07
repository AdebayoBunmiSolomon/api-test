export interface ApiSuccessResponse<T = unknown> {
  data: T | null;
  success: boolean;
  message: string;
}

export interface ApiErrorResponse {
  message?: string;
  code?: string;
  details?: Record<string, unknown>;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  details?: Record<string, unknown>;
}

export interface LoginResponse {
  id: string;
  token: string;
  fullName: string;
  profilePicture: string;
}

export interface GetUserResponse {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}
