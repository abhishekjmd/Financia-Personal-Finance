import { createContext, useContext, useReducer, useEffect, useState } from "react";
import { INITIAL_TRANSACTIONS } from "../data/transactions";

const AppContext = createContext(null);

const STORAGE_KEY = "finance_dashboard_v1";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function saveToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

const initialState = {
  transactions: INITIAL_TRANSACTIONS,
  role: "viewer", // viewer | admin
  filters: {
    search: "",
    type: "all",
    category: "all",
    dateRange: "all",
    sortBy: "date",
    sortDir: "desc",
  },
  darkMode: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload };

    case "TOGGLE_DARK":
      return { ...state, darkMode: !state.darkMode };

    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case "RESET_FILTERS":
      return { ...state, filters: initialState.filters };

    case "ADD_TRANSACTION": {
      const newTx = { ...action.payload, id: `tx-${Date.now()}` };
      return { ...state, transactions: [newTx, ...state.transactions] };
    }

    case "EDIT_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    case "HYDRATE":
      return { ...action.payload };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const stored = loadFromStorage();
  const [state, dispatch] = useReducer(reducer, stored || initialState);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.darkMode);
  }, [state.darkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

// Derived selectors
export function useFilteredTransactions() {
  const { state } = useApp();
  const { transactions, filters } = state;
  const { search, type, category, dateRange, sortBy, sortDir } = filters;

  let result = [...transactions];

  if (search.trim()) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.amount.toString().includes(q)
    );
  }

  if (type !== "all") result = result.filter((t) => t.type === type);
  if (category !== "all") result = result.filter((t) => t.category === category);

  if (dateRange !== "all") {
    const now = new Date();
    const cutoff = {
      "7d": new Date(now - 7 * 86400000),
      "30d": new Date(now - 30 * 86400000),
      "90d": new Date(now - 90 * 86400000),
      "6m": new Date(now - 180 * 86400000),
    }[dateRange];
    if (cutoff) result = result.filter((t) => new Date(t.date) >= cutoff);
  }

  result.sort((a, b) => {
    let va = sortBy === "date" ? new Date(a.date) : sortBy === "amount" ? a.amount : a[sortBy];
    let vb = sortBy === "date" ? new Date(b.date) : sortBy === "amount" ? b.amount : b[sortBy];
    if (va < vb) return sortDir === "asc" ? -1 : 1;
    if (va > vb) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  return result;
}

export function useSummary() {
  const { state } = useApp();
  const { transactions } = state;

  const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = income - expenses;
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;

  return { income, expenses, balance, savingsRate };
}
