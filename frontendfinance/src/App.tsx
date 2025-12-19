import { useState, useEffect, useContext } from "react";
import { Socket } from "socket.io-client";

import { Balance } from "./components/Balance";
import { TransactionForm } from "./components/TransactionForm";
import { TransactionList } from "./components/TransactionList";
import { Stats } from "./components/Stats";
import { Header } from "./components/Header";
import { Login } from "./components/Login";

import { AuthContext } from "./context/AuthContext";

import { getExpenses } from "./services/expenses";
import { getIncomes } from "./services/incomes";

import { initSocket } from "./socket/ioClient";

/* =========================
   Types
========================= */

export interface Notification {
  id: number;
  message: string;
  type: "info" | "success" | "warning";
  date: string;
}

/* =========================
   App
========================= */

export default function App() {
  const { token, logout, userId } = useContext(AuthContext);

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"transactions" | "stats">("transactions");
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);

  /* =========================
     Load transactions
  ========================= */
  const loadTransactions = async () => {
    try {
      const expensesRes = await getExpenses();
      const incomesRes = await getIncomes();

      const normalize = (res: any) => {
        if (!res) return [];
        if (Array.isArray(res.data)) return res.data;
        if (Array.isArray(res.data?.data)) return res.data.data;
        return [];
      };

      const expenses = normalize(expensesRes);
      const incomes = normalize(incomesRes);

      const expFormatted = expenses.map((e: any) => ({
        id: e.id,
        userId: e.userId,
        type: "expense",
        name: e.name,
        amount: Number(e.amount) || 0,
        date: e.date,
      }));

      const incFormatted = incomes.map((i: any) => ({
        id: i.id,
        userId: i.userId,
        type: "income",
        name: i.name,
        amount: Number(i.amount) || 0,
        date: i.date,
      }));

      const onlyMine =
        userId != null
          ? [...expFormatted, ...incFormatted].filter(t => t.userId === userId)
          : [];

      setTransactions(onlyMine);
    } catch (err) {
      console.error("❌ Load transactions error:", err);
      setTransactions([]);
    }
  };

  useEffect(() => {
    if (token) loadTransactions();
  }, [token, userId]);

  /* =========================
     Initialize Socket
  ========================= */
  useEffect(() => {
    if (!token) return;

    const s = initSocket(token);
    setSocket(s);
  }, [token]);

  /* =========================
     Socket Event Handlers
  ========================= */
  useEffect(() => {
    if (!socket) return;

    const handleNewNotification = (notification: Notification) => {
      setNotifications(prev => [
        {
          ...notification,
          id: Number(notification.id ?? Date.now()),
          date: notification.date ?? new Date().toISOString()
        },
        ...prev
      ]);
    };

    socket.on("newNotification", handleNewNotification);
    socket.on("income:created", loadTransactions);
    socket.on("expense:created", loadTransactions);

    return () => {
      socket.off("newNotification", handleNewNotification);
      socket.off("income:created", loadTransactions);
      socket.off("expense:created", loadTransactions);
    };
  }, [socket]);

  /* =========================
     Guards
  ========================= */
  if (!token) return <Login />;

  const safeTransactions = Array.isArray(transactions) ? transactions : [];

  /* =========================
     Render
  ========================= */
  return (
    <div
      className={`min-h-screen ${
        isDarkMode
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-br from-blue-50 to-indigo-100"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Header
          userName="Користувач"
          onLogout={logout}
          notifications={notifications}
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode(prev => !prev)}
        />

        <Balance transactions={safeTransactions} isDarkMode={isDarkMode} />

        <div className="mb-6">
          <TransactionForm
            isDarkMode={isDarkMode}
            onTransactionAdded={loadTransactions}
          />
        </div>

        <div
          className={`rounded-xl shadow-sm mb-6 p-1 flex gap-2 ${
            isDarkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <button
            onClick={() => setActiveTab("transactions")}
            className={`flex-1 py-3 px-4 rounded-lg ${
              activeTab === "transactions"
                ? "bg-indigo-600 text-white"
                : isDarkMode
                ? "text-gray-300 hover:bg-gray-700"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Транзакції
          </button>

          <button
            onClick={() => setActiveTab("stats")}
            className={`flex-1 py-3 px-4 rounded-lg ${
              activeTab === "stats"
                ? "bg-indigo-600 text-white"
                : isDarkMode
                ? "text-gray-300 hover:bg-gray-700"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Статистика
          </button>
        </div>

        {activeTab === "transactions" ? (
          <TransactionList
            transactions={safeTransactions}
            isDarkMode={isDarkMode}
            onTransactionDeleted={loadTransactions}
          />
        ) : (
          <Stats transactions={safeTransactions} isDarkMode={isDarkMode} />
        )}
      </div>
    </div>
  );
}
