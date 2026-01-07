import { authService } from "../services/auth.service";

// Helper functions
export const getToken = () => {
  return "XXXXXXX";
};

export const refreshToken = async () => {
  const refresh = "XXXXXXX";
  if (!refresh) throw new Error("No refresh token");

  const newToken = await authService.refreshToken(refresh);
  return newToken;
};

export const onAuthError = async () => {
  // You might need to handle navigation here or emit an event
  // EventEmitter.emit('AUTH_ERROR');
};
