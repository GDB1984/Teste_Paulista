"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthContext";

type Tab = "saldo" | "extrato" | "dados";

export default function DashboardClient() {
  const { customer, isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("saldo");
  const [showBalance, setShowBalance] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  if (!customer) return null;

  function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function handleLogout() {
    logout();
    router.push("/");
  }

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: "saldo", label: "Saldo", icon: "💰" },
    { key: "extrato", label: "Extrato", icon: "📋" },
    { key: "dados", label: "Meus Dados", icon: "👤" },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#cc092f] to-[#a00725] text-white shadow-lg">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">Bradesco</h1>
            <p className="text-red-200 text-xs">Internet Banking</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm hidden sm:block">
              Olá, {customer.name.split(" ")[0]}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors cursor-pointer"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-3 text-sm font-medium transition-colors cursor-pointer ${
                activeTab === tab.key
                  ? "border-b-2 border-[#cc092f] text-[#cc092f]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <span className="mr-1">{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Saldo */}
        {activeTab === "saldo" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-[#cc092f] to-[#d4213a] p-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-white text-lg font-semibold">
                    Saldo em Conta Corrente
                  </h2>
                  <button
                    onClick={() => setShowBalance(!showBalance)}
                    className="text-white/80 text-sm hover:text-white cursor-pointer"
                  >
                    {showBalance ? "Ocultar" : "Mostrar"}
                  </button>
                </div>
                <p className="text-white text-4xl font-bold">
                  {showBalance ? formatCurrency(customer.balance) : "R$ ••••••"}
                </p>
                <p className="text-red-200 text-sm mt-2">
                  Ag: {customer.agency} | Cc: {customer.account}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl shadow-sm p-5 text-center">
                <p className="text-gray-500 text-sm">Tipo de Conta</p>
                <p className="text-gray-900 font-semibold mt-1">
                  {customer.accountType}
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 text-center">
                <p className="text-gray-500 text-sm">Agência</p>
                <p className="text-gray-900 font-semibold mt-1">
                  {customer.agency}
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 text-center">
                <p className="text-gray-500 text-sm">Conta</p>
                <p className="text-gray-900 font-semibold mt-1">
                  {customer.account}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Extrato */}
        {activeTab === "extrato" && (
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">
                Extrato da Conta
              </h2>
              <p className="text-sm text-gray-500">Últimas movimentações</p>
            </div>
            <div className="divide-y divide-gray-100">
              {customer.transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                        tx.type === "credit"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {tx.type === "credit" ? "↑" : "↓"}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {tx.description}
                      </p>
                      <p className="text-xs text-gray-400">{tx.date}</p>
                    </div>
                  </div>
                  <span
                    className={`font-semibold ${
                      tx.type === "credit"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {tx.type === "credit" ? "+" : "-"}{" "}
                    {formatCurrency(tx.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Meus Dados */}
        {activeTab === "dados" && (
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">
                Dados do Cliente
              </h2>
            </div>
            <div className="p-6 space-y-5">
              {[
                { label: "Nome Completo", value: customer.name },
                { label: "CPF", value: customer.cpf },
                { label: "Data de Nascimento", value: customer.birthDate },
                { label: "E-mail", value: customer.email },
                { label: "Telefone", value: customer.phone },
                { label: "Endereço", value: customer.address },
                { label: "Agência", value: customer.agency },
                { label: "Conta", value: customer.account },
                { label: "Tipo de Conta", value: customer.accountType },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4"
                >
                  <span className="text-sm text-gray-500 sm:w-48 shrink-0">
                    {label}
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-gray-400">
        Simulação educacional — não é um site oficial do Bradesco
      </footer>
    </div>
  );
}
