// src/services/financial/transfers-scheduled.ts

import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { TransfersScheduledDTO } from "./types";
import AuthAxios from "@/lib/auth/axios";

const getTransfersScheduled = async (): Promise<TransfersScheduledDTO> => {
  const ax = AuthAxios.getInstance().getAxios();
  try {
    const endpoint = "/financial/transfers/scheduled";

    const headers = {
      "Content-Type": "application/json",
    };

    const response = await ax.get<TransfersScheduledDTO>(endpoint, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error("Transfers scheduled fetch error:", error);
    toast.error("Planlanmış transferler alınamadı");
    throw error;
  }
};

const useTransfersScheduled = (
  options?: UseQueryOptions<TransfersScheduledDTO>
) =>
  useQuery({
    queryKey: ["financial/transfers/scheduled"],
    queryFn: getTransfersScheduled,
    ...options,
  });

export default useTransfersScheduled;
