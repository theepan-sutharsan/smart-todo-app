"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { SessionUser } from "@/types";
import { getSession, loginAsGuest, logoutUser } from "@/utils/authStorage";

type AuthContextValue = {
  user: SessionUser | null;
  ready: boolean;
  logout: () => void;
  loginGuest: (name?: string) => SessionUser;
  refresh: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const SESSION_EVENT = "smart_todo_session_updated";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(() => {
    setUser(getSession());
  }, []);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- hydrate session from localStorage after SSR */
    setUser(getSession());
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    const onSession = () => setUser(getSession());
    window.addEventListener(SESSION_EVENT, onSession);
    return () => window.removeEventListener(SESSION_EVENT, onSession);
  }, []);

  const logout = useCallback(() => {
    logoutUser();
    setUser(null);
  }, []);

  const loginGuest = useCallback((name?: string) => {
    const result = loginAsGuest(name);
    setUser(result.user);
    return result.user;
  }, []);

  const value = useMemo(
    () => ({ user, ready, logout, loginGuest, refresh }),
    [user, ready, logout, loginGuest, refresh],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
