// api/types/axios.d.ts
import "axios";

declare module "axios" {
  export interface InternalAxiosRequestConfig {
    metadata?: {
      startTime: number;
    };
    _retry?: boolean;
  }

  //extends the config you pass to requests
  export interface AxiosRequestConfig {
    skipAuth?: boolean;
  }
}
