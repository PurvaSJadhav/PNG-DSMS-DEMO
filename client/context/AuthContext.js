"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  // Load user info from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("userInfo");
      if (stored) setUser(JSON.parse(stored));
    } catch (err) {
      console.warn("Failed to parse userInfo from localStorage");
    } finally {
      setLoading(false);
    }
  }, []);

  // 🔹 Login function (no userType, backend decides role)
  const login = async (email, password) => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password },
        { withCredentials: true }
      );

      const userData = {
        email: data.email || data.user?.email || email, // fallback
        token: data.token,
        role: data.role,
      };

      // Save user
      setUser(userData);
      localStorage.setItem("userInfo", JSON.stringify(userData));

      // 🔹 Redirect based on role
      switch (data.role) {
        case "admin":
          router.push("/admin/dashboard");
          break;
        case "security":
          router.push("/security/dashboard");
          break;
        case "driver":
          router.push("/driver/dashboard");
          break;
        default:
          router.push("/");
          break;
      }
    } catch (err) {
      const message =
        err.response?.data?.message || "Login failed. Check your credentials.";
      throw new Error(message);
    }
  };

  // 🔹 Logout function
  const logout = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
    } catch (err) {
      console.warn("Logout API failed", err);
    }

    setUser(null);
    localStorage.removeItem("userInfo");
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
