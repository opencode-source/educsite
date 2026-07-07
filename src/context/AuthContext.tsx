"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { User } from "@/lib/types";
import { createLocalStorageStore } from "@/lib/localStorageStore";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (identifier: string, password: string) => boolean;
  logout: () => void;
}

const authStore = createLocalStorageStore<User | null>("opencode.auth", null);

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function deriveName(identifier: string) {
  const trimmed = identifier.trim();
  if (trimmed.includes("@")) {
    return trimmed.split("@")[0];
  }
  return trimmed;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const user = useSyncExternalStore(
    authStore.subscribe,
    authStore.getSnapshot,
    authStore.getServerSnapshot
  );

  const login = useCallback((identifier: string, password: string) => {
    if (!identifier.trim() || !password.trim()) {
      return false;
    }

    authStore.set({
      name: deriveName(identifier),
      identifier: identifier.trim(),
    });
    return true;
  }, []);

  const logout = useCallback(() => {
    authStore.set(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: user !== null, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
