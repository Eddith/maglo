// src/services/financial/working-capital.ts

import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { WorkingCapitalDTO } from "./types";
import AuthAxios from "@/lib/auth/axios";

const getWorkingCapital = async (): Promise<WorkingCapitalDTO> => {
  const ax = AuthAxios.getInstance().getAxios();
  try {
    const endpoint = "/financial/working-capital";

    const headers = {
      "Content-Type": "application/json",
    };

    const response = await ax.get<WorkingCapitalDTO>(endpoint, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error("Working capital fetch error:", error);
    toast.error("Çalışma sermayesi alınamadı");
    throw error;
  }
};

const useWorkingCapital = (options?: UseQueryOptions<WorkingCapitalDTO>) =>
  useQuery({
    queryKey: ["financial/working-capital"],
    queryFn: getWorkingCapital,
    ...options,
  });

export default useWorkingCapital;
