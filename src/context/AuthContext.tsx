"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import type { AuthState, User } from "@/types";

// ─── Mock Credentials ─────────────────────────────────────────────────────────

const MOCK_USERS: Record<string, { password: string; user: User }> = {
  "demo@voltex.io": {
    password: "demo1234",
    user: {
      id: "user_001",
      name: "Alex Rivera",
      email: "demo@voltex.io",
      role: "user",
    },
  },
  "admin@voltex.io": {
    password: "admin1234",
    user: {
      id: "user_admin",
      name: "Admin User",
      email: "admin@voltex.io",
      role: "admin",
    },
  },
};

// ─── Actions ──────────────────────────────────────────────────────────────────

type AuthAction =
  | { type: "LOGIN"; payload: User }
  | { type: "LOGOUT" }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "HYDRATE"; payload: User };

// ─── Reducer ──────────────────────────────────────────────────────────────────

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "HYDRATE":
    case "LOGIN":
      return { user: action.payload, isAuthenticated: true, isLoading: false };
    case "LOGOUT":
      return { user: null, isAuthenticated: false, isLoading: false };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
};

// ─── Context ──────────────────────────────────────────────────────────────────

export interface LoginResult {
  success: boolean;
  error?: string;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<LoginResult>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "electronics_store_user";

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Hydrate session on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const user: User = JSON.parse(stored);
        dispatch({ type: "HYDRATE", payload: user });
      } else {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    } catch {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string): Promise<LoginResult> => {
      dispatch({ type: "SET_LOADING", payload: true });

      // Simulate network latency
      await new Promise((res) => setTimeout(res, 800));

      const record = MOCK_USERS[email.toLowerCase()];
      if (!record || record.password !== password) {
        dispatch({ type: "SET_LOADING", payload: false });
        return { success: false, error: "Invalid email or password." };
      }

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(record.user));
      } catch {
        // Ignore storage errors
      }

      dispatch({ type: "LOGIN", payload: record.user });
      return { success: true };
    },
    []
  );

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    dispatch({ type: "LOGOUT" });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
