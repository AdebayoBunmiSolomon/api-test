export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  password: string;
}

export interface GetUserPostByIdReq {
  id: number;
}
