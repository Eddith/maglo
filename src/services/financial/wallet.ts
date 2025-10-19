// src/services/financial/wallet.ts

import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { WalletDTO } from "./types";
import AuthAxios from "@/lib/auth/axios";

const getWallet = async (): Promise<WalletDTO> => {
  const ax = AuthAxios.getInstance().getAxios();
  try {
    const endpoint = "/financial/wallet";

    const headers = {
      "Content-Type": "application/json",
    };

    const response = await ax.get<WalletDTO>(endpoint, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error("Wallet fetch error:", error);
    toast.error("Wallet alınamadı");
    throw error;
  }
};

const useWallet = (options?: UseQueryOptions<WalletDTO>) =>
  useQuery({
    queryKey: ["financial/wallet"],
    queryFn: getWallet,
    ...options,
  });

export default useWallet;
