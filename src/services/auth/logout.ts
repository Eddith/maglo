// src/services/auth.ts

import AuthAxios from "@/lib/auth/axios";
import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { logout as logoutAction } from "@/lib/auth/session";

const logout = async (): Promise<void> => {
  const ax = AuthAxios.getInstance().getAxios();
  try {
    const endpoint = "/users/logout";

    const headers = {
      "Content-Type": "application/json",
    };

    const response = await ax.post<void>(endpoint, undefined, {
      headers,
    });

    await logoutAction();

    return response.data;
  } catch (error) {
    console.error("Logout error:", error);
    toast.error("Çıkış yaparken bir hata oluştu");
    throw error;
  }
};

const useLogout = (options?: UseMutationOptions<void, unknown, void>) =>
  useMutation(
    options ? { ...options, mutationFn: logout } : { mutationFn: logout }
  );

export default useLogout;
