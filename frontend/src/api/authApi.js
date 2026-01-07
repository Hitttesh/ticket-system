// src/api/authApi.js
import api from "./client";

export const register = async (data) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};

export const login = async (data) => {
  const res = await api.post("/auth/login", data);
  return res.data; // { access_token, token_type }
};

export const me = async () => {
  const res = await api.get("/auth/me");
  return res.data; // { id, name, email, role, ... }
};