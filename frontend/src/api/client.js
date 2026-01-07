// src/api/client.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000", // FastAPI backend
});

// Add token from localStorage if present and log requests for debugging
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // debug logging - remove in production
  try {
    console.debug("[API REQUEST]", {
      url: config.url,
      method: config.method,
      params: config.params,
      data: config.data,
      headers: config.headers ? { ...config.headers, Authorization: config.headers.Authorization } : undefined,
    });
  } catch (e) {
    // ignore logging errors
  }

  return config;
});

api.interceptors.response.use(
  (res) => {
    // debug response
    console.debug("[API RESPONSE]", { url: res.config.url, status: res.status, data: res.data });
    return res;
  },
  (err) => {
    console.error("[API ERROR]", {
      url: err?.config?.url,
      status: err?.response?.status,
      data: err?.response?.data,
      message: err?.message,
    });
    return Promise.reject(err);
  }
);

export default api;
