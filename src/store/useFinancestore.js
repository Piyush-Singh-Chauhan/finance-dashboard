import { create } from "zustand";
import mockTransactions from "../data/mockTransactions";

const useFinanceStore = create((set, get) => ({
  role: localStorage.getItem("role") || "viewer",
  transactions: JSON.parse(localStorage.getItem("transactions")) || mockTransactions,
  search: "",
  filterType: "all",

  setRole: (role) => {
    localStorage.setItem("role", role);
    set({ role });
  },

  setSearch: (search) => set({ search }),

  setFilterType: (filterType) => set({ filterType }),

  addTransaction: (transaction) => {
    const updated = [transaction, ...get().transactions];
    localStorage.setItem("transactions", JSON.stringify(updated));
    set({ transactions: updated });
  },

  deleteTransaction: (id) => {
    const updated = get().transactions.filter((item) => item.id !== id);
    localStorage.setItem("transactions", JSON.stringify(updated));
    set({ transactions: updated });
  },
}));

export default useFinanceStore;