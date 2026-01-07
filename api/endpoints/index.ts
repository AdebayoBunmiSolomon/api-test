// api/config/endpoints.ts
const v1 = "/api/v1";

export const ENDPOINTS = {
  AUTH: {
    LOGIN: `${v1}/auth/login`,
    REGISTER: `${v1}/auth/register`,
    REFRESH: `${v1}/auth/refresh`,
    ME: `${v1}/auth/me`,
  },
  USERS: {
    BASE: `${v1}/users`,
    BY_ID: (id: string) => `${v1}/users/${id}`,
  },
  // Add more as needed
};
