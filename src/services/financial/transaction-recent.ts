// src/services/financial/transaction-recent.ts

import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { RecentTransactionsDTO } from "./types";
import AuthAxios from "@/lib/auth/axios";

const getRecentTransactions = async (): Promise<RecentTransactionsDTO> => {
  const ax = AuthAxios.getInstance().getAxios();
  try {
    const endpoint = "/financial/transactions/recent";
    const params = {
      limit: 5,
    };

    const headers = {
      "Content-Type": "application/json",
    };

    const response = await ax.get<RecentTransactionsDTO>(endpoint, {
      headers,
      params,
    });

    return response.data;
  } catch (error) {
    console.error("Recent transactions fetch error:", error);
    toast.error("Son işlemler alınamadı");
    throw error;
  }
};

const useRecentTransactions = (
  options?: UseQueryOptions<RecentTransactionsDTO>
) =>
  useQuery({
    queryKey: ["financial/transactions/recent"],
    queryFn: getRecentTransactions,
    ...options,
  });

export default useRecentTransactions;
