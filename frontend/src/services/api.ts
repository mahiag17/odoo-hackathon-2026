// import axios from "axios";

// export const api = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api/v1",
//   withCredentials: true,
// });


import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api/v1",
  withCredentials: true,
});

// Attach token on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("transitops_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});