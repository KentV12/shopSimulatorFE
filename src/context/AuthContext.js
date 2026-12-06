import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { authApi, getStoredToken, setStoredToken } from "../services/api";

const USERNAME_STORAGE_KEY = "shop_simulator_username";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredToken());
  const [username, setUsername] = useState(
    () => localStorage.getItem(USERNAME_STORAGE_KEY) || ""
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState("login"); // "login" | "register"

  const isAuthenticated = Boolean(token);

  const openAuthModal = useCallback((mode = "login") => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const login = useCallback(async ({ username: user, password }) => {
    const jwt = await authApi.login({ username: user, password });
    const cleanedToken = (jwt || "").trim();
    if (!cleanedToken) {
      throw new Error("Server returned an empty token.");
    }

    setStoredToken(cleanedToken);
    localStorage.setItem(USERNAME_STORAGE_KEY, user);
    setToken(cleanedToken);
    setUsername(user);
    setAuthModalOpen(false);
    toast.success(`Welcome back, ${user}!`);
    return cleanedToken;
  }, []);

  const register = useCallback(async ({ username: user, password }) => {
    await authApi.register({ username: user, password });
    toast.success("Account created! You can now sign in.");
    setAuthModalMode("login");
  }, []);

  const logout = useCallback((silent = false) => {
    setStoredToken("");
    localStorage.removeItem(USERNAME_STORAGE_KEY);
    setToken("");
    setUsername("");
    if (!silent) {
      toast.info("Signed out.");
    }
  }, []);

  const value = useMemo(
    () => ({
      token,
      username,
      isAuthenticated,
      authModalOpen,
      authModalMode,
      setAuthModalMode,
      openAuthModal,
      closeAuthModal,
      login,
      register,
      logout,
    }),
    [
      token,
      username,
      isAuthenticated,
      authModalOpen,
      authModalMode,
      openAuthModal,
      closeAuthModal,
      login,
      register,
      logout,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
