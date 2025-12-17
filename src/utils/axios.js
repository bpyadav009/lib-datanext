// import axios from "axios";

// const api = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_API_URL,
//   headers: {
//     "Content-Type": "application/json"
//   }
// });

// export default api;
import axios from "axios";

// Your domain (example: https://admin.libwana.com)
const BASE = process.env.NEXT_PUBLIC_API_URL;

// Final API path (always add /api prefix)
const API_BASE = BASE?.endsWith("/api") ? BASE : `${BASE}/api`;

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add Bearer Token Automatically
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
