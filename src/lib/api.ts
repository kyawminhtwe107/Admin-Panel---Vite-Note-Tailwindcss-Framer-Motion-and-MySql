import axios from "axios";

const baseURL = import.meta.env.DEV
  ? (import.meta.env.VITE_API_URL ?? "http://127.0.0.1:5174/api")
  : "/api";

export const api = axios.create({ baseURL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status as number | undefined;
    const requestUrl = String(error.config?.url ?? "");
    const isLoginRequest = requestUrl.endsWith("/auth/login");

    if (status === 401 && !isLoginRequest) {
      localStorage.removeItem("auth_token");

      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.replace("/login");
      }
    }

    return Promise.reject(error);
  }
);
