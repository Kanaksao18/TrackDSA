import axios from "axios";
import { useAuthStore } from "../store/authStore";
import { refreshAccessToken } from "./auth";

const API = axios.create({
  baseURL: "http://localhost:8081",
});

// attach token
API.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// response handling
API.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalRequest = err.config;

    // 🔁 token expired
    if (err.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const newToken = await refreshAccessToken();
      if (newToken) {
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return API(originalRequest);
      }
    }

    // 🚫 role mismatch → logout immediately
    if (err.response?.status === 403) {
      console.error("Forbidden – insufficient role");
    }

    return Promise.reject(err);
  }
);

export default API;
