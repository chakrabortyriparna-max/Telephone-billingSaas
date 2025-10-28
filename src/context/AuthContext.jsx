import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
// import { apiFetch } from "../api/api"; // use when you have a backend

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("tb_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem("tb_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("tb_user");
    }
  }, [user]);

  async function login({ email, password }) {
    setLoading(true);
    try {
      // Replace this with real API call
      await new Promise((r) => setTimeout(r, 600));
      const res = {
        token: "demo-token-123",
        user: { id: "u123", email, name: email.split("@")[0], balance: 12.34, isAdmin: email === "admin@example.com" }
      };

      localStorage.setItem("tb_token", res.token);
      setUser(res.user);
      setLoading(false);
      return { ok: true };
    } catch (err) {
      setLoading(false);
      return { ok: false, error: err.message || "Login failed" };
    }
  }

  function logout() {
    localStorage.removeItem("tb_token");
    localStorage.removeItem("tb_user");
    setUser(null);
    navigate("/login");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
