import axios from "axios";
import { useAuthStore } from "../store/authStore";

// 🚫 NO interceptors here
const AUTH_API = axios.create({
  baseURL: "http://localhost:8081",
});

export async function refreshAccessToken() {
  const { refreshToken, login, logout } =
    useAuthStore.getState();

  if (!refreshToken){  
    logout() ;
    return null;
  }

  try {
    const { data } = await AUTH_API.post(
      "/auth/refresh",
      { refreshToken }
    );

    // ✅ Update Zustand (persist will sync to localStorage)
    login({
      user: data.user,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    });

    return data.accessToken;
  } catch (error) {
    console.error("Refresh token failed", error);
    logout();
    return null;
  }
}
