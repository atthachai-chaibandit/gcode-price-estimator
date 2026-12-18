export const API_URL = process.env.API_URL ?? "http://localhost:5000";

export const endpoints = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    me: "/auth/me",
    refresh_token: "/auth/refresh",
    logout: "/auth/logout",
  },
  user: "/auth/me",
} as const;
