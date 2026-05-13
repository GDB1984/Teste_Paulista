"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthContext";

export default function LoginForm() {
  const [cpf, setCpf] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState<"cpf" | "password">("cpf");
  const { login } = useAuth();
  const router = useRouter();

  function formatCpf(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
    if (digits.length <= 9)
      return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
  }

  function handleCpfSubmit(e: FormEvent) {
    e.preventDefault();
    const digits = cpf.replace(/\D/g, "");
    if (digits.length !== 11) {
      setError("CPF deve conter 11 dígitos.");
      return;
    }
    setError("");
    setStep("password");
  }

  function handlePasswordSubmit(e: FormEvent) {
    e.preventDefault();
    if (!password) {
      setError("Digite sua senha.");
      return;
    }
    const result = login(cpf, password);
    if (result.success) {
      router.push("/dashboard");
    } else {
      setError(result.error);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-[#cc092f] to-[#a00725] p-6 text-center">
          <h1 className="text-white text-3xl font-bold tracking-wide">
            Bradesco
          </h1>
          <p className="text-red-200 text-sm mt-1">Internet Banking</p>
        </div>

        <div className="p-8">
          {step === "cpf" ? (
            <form onSubmit={handleCpfSubmit}>
              <label
                htmlFor="cpf"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Digite seu CPF
              </label>
              <input
                id="cpf"
                type="text"
                inputMode="numeric"
                value={cpf}
                onChange={(e) => setCpf(formatCpf(e.target.value))}
                placeholder="000.000.000-00"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 text-lg focus:border-[#cc092f] focus:outline-none transition-colors"
                autoFocus
              />
              {error && (
                <p className="text-red-600 text-sm mt-2">{error}</p>
              )}
              <button
                type="submit"
                className="w-full mt-6 py-3 bg-[#cc092f] text-white font-semibold rounded-lg hover:bg-[#a00725] transition-colors text-lg cursor-pointer"
              >
                Continuar
              </button>
            </form>
          ) : (
            <form onSubmit={handlePasswordSubmit}>
              <button
                type="button"
                onClick={() => {
                  setStep("cpf");
                  setPassword("");
                  setError("");
                }}
                className="text-[#cc092f] text-sm font-medium mb-4 hover:underline cursor-pointer"
              >
                ← Voltar
              </button>
              <p className="text-sm text-gray-500 mb-1">CPF: {cpf}</p>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700 mb-2 mt-4"
              >
                Digite sua senha
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Senha"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 text-lg focus:border-[#cc092f] focus:outline-none transition-colors"
                autoFocus
              />
              {error && (
                <p className="text-red-600 text-sm mt-2">{error}</p>
              )}
              <button
                type="submit"
                className="w-full mt-6 py-3 bg-[#cc092f] text-white font-semibold rounded-lg hover:bg-[#a00725] transition-colors text-lg cursor-pointer"
              >
                Entrar
              </button>
            </form>
          )}
        </div>

        <div className="bg-gray-50 px-8 py-4 text-center">
          <p className="text-xs text-gray-400">
            Simulação educacional — não é um site oficial do Bradesco
          </p>
        </div>
      </div>
    </div>
  );
}
