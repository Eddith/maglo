import { create } from "zustand";

type DashboardState = {
  totalBalance: number;
  totalExpense: number;
  totalSavings: number;
  setTotalBalance: (totalBalance: number) => void;
  setTotalExpense: (totalExpense: number) => void;
  setTotalSavings: (totalSavings: number) => void;
};

export const useDashboardStore = create<DashboardState>((set, get) => ({
  totalBalance: 0,
  totalExpense: 0,
  totalSavings: 0,
  setTotalBalance: (totalBalance: number) =>
    set({
      totalBalance: !get().totalBalance
        ? totalBalance
        : get().totalBalance + totalBalance,
    }),
  setTotalExpense: (totalExpense: number) =>
    set({
      totalExpense: !get().totalExpense
        ? totalExpense
        : get().totalExpense + totalExpense,
    }),
  setTotalSavings: (totalSavings: number) =>
    set({
      totalSavings: !get().totalSavings
        ? totalSavings
        : get().totalSavings + totalSavings,
    }),
}));
