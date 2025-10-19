// src/services/financial/summary.ts

import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { FinancialSummaryDTO } from "./types";
import AuthAxios from "@/lib/auth/axios";

const getFinancialSummary = async (): Promise<FinancialSummaryDTO> => {
  const ax = AuthAxios.getInstance().getAxios();
  try {
    const endpoint = "/financial/summary";

    const headers = {
      "Content-Type": "application/json",
    };

    const response = await ax.get<FinancialSummaryDTO>(endpoint, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error("Financial summary fetch error:", error);
    toast.error("Finansal özet alınırken bir hata oluştu");
    throw error;
  }
};

const useFinancialSummary = (options?: UseQueryOptions<FinancialSummaryDTO>) =>
  useQuery({
    queryKey: ["financial/summary"],
    queryFn: getFinancialSummary,
    ...options,
  });

export default useFinancialSummary;
