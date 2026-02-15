import React, { createContext, useEffect, useMemo, useState } from "react";
import { api, getStoredToken, setToken } from "../api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setTok] = useState(getStoredToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setToken(token);
    async function load() {
      try {
        if (token) {
          const r = await api.get("/auth/me");
          setUser(r.data.user);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
        localStorage.removeItem("token");
        setTok(null);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [token]);

  const value = useMemo(() => ({
    token,
    user,
    loading,
    async login(email, password) {
      const r = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", r.data.token);
      setTok(r.data.token);
      setUser(r.data.user);
    },
    async register(name, email, password) {
      await api.post("/auth/register", { name, email, password });
    },
    logout() {
      localStorage.removeItem("token");
      setTok(null);
      setUser(null);
    }
  }), [token, user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
