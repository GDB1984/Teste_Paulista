"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { mockCustomer, type Customer } from "../lib/mockData";

interface AuthContextType {
  customer: Customer | null;
  isAuthenticated: boolean;
  login: (cpf: string, password: string) => { success: boolean; error: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState<Customer | null>(null);

  const login = useCallback((cpf: string, password: string) => {
    const normalizedCpf = cpf.replace(/\D/g, "");
    const mockCpf = mockCustomer.cpf.replace(/\D/g, "");

    if (normalizedCpf !== mockCpf) {
      return { success: false, error: "CPF não encontrado." };
    }
    if (password !== mockCustomer.password) {
      return { success: false, error: "Senha incorreta." };
    }

    setCustomer(mockCustomer);
    return { success: true, error: "" };
  }, []);

  const logout = useCallback(() => {
    setCustomer(null);
  }, []);

  return (
    <AuthContext value={{ customer, isAuthenticated: !!customer, login, logout }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
