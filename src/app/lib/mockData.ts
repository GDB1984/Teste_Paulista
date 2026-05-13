export interface Transaction {
  id: number;
  date: string;
  description: string;
  amount: number;
  type: "credit" | "debit";
}

export interface Customer {
  name: string;
  cpf: string;
  agency: string;
  account: string;
  password: string;
  balance: number;
  email: string;
  phone: string;
  address: string;
  birthDate: string;
  accountType: string;
  transactions: Transaction[];
}

export const mockCustomer: Customer = {
  name: "João Carlos da Silva",
  cpf: "123.456.789-00",
  agency: "0001",
  account: "12345-6",
  password: "Bradesco@2026",
  balance: 15432.87,
  email: "joao.silva@email.com",
  phone: "(11) 98765-4321",
  address: "Rua das Flores, 123 - São Paulo, SP",
  birthDate: "15/03/1985",
  accountType: "Conta Corrente",
  transactions: [
    {
      id: 1,
      date: "13/05/2026",
      description: "PIX Recebido - Maria Souza",
      amount: 1500.0,
      type: "credit",
    },
    {
      id: 2,
      date: "12/05/2026",
      description: "Pagamento Boleto - Energia",
      amount: 245.6,
      type: "debit",
    },
    {
      id: 3,
      date: "11/05/2026",
      description: "Transferência TED Recebida",
      amount: 3200.0,
      type: "credit",
    },
    {
      id: 4,
      date: "10/05/2026",
      description: "Compra no Débito - Supermercado",
      amount: 387.45,
      type: "debit",
    },
    {
      id: 5,
      date: "09/05/2026",
      description: "PIX Enviado - Pedro Oliveira",
      amount: 200.0,
      type: "debit",
    },
    {
      id: 6,
      date: "08/05/2026",
      description: "Salário",
      amount: 8500.0,
      type: "credit",
    },
    {
      id: 7,
      date: "07/05/2026",
      description: "Pagamento Boleto - Internet",
      amount: 119.9,
      type: "debit",
    },
    {
      id: 8,
      date: "06/05/2026",
      description: "Compra no Crédito - Farmácia",
      amount: 78.5,
      type: "debit",
    },
  ],
};
