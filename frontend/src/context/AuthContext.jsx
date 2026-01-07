// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { me as meApi } from "../api/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(
    () => localStorage.getItem("access_token") || null
  );
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!accessToken);

  const isAuthenticated = !!accessToken;

  // loadMe now returns the loaded user (or null) so callers can await it
  const loadMe = async () => {
    if (!localStorage.getItem("access_token")) {
      setUser(null);
      setLoading(false);
      return null;
    }
    try {
      setLoading(true);
      const u = await meApi();
      setUser(u);
      return u;
    } catch (err) {
      console.error("Failed to load current user:", err);
      localStorage.removeItem("access_token");
      setAccessToken(null);
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // login now awaits loadMe and returns its result
  const login = async (token) => {
    localStorage.setItem("access_token", token);
    setAccessToken(token);
    // return the user object after fetching
    return await loadMe();
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setAccessToken(null);
    setUser(null);
  };

  useEffect(() => {
    if (accessToken) loadMe();
    else setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = {
    accessToken,
    isAuthenticated,
    login,
    logout,
    user,
    loading,
    loadMe,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
