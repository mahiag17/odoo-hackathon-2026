import { api } from "./api";

export type UserProfile = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  isActive: boolean;
};

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    localStorage.setItem("transitops_token", token);
  } else {
    delete api.defaults.headers.common.Authorization;
    localStorage.removeItem("transitops_token");
  }
}

export async function getCurrentUser() {
  const response = await api.get<{ data: UserProfile }>("/auth/me");
  return response.data.data;
}

export function initAuth() {
  const token = localStorage.getItem("transitops_token");
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  }
}
