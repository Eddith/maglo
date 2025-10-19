// src/services/auth.ts

import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";
import { SignInDTO } from "./types";
import { login } from "@/lib/auth/session";

export type LoginPayload = {
  email: string;
  password: string;
};

const signIn = async (payload: LoginPayload): Promise<SignInDTO> => {
  try {
    const endpoint = "/users/login";

    const headers = {
      "Content-Type": "application/json",
    };

    const response = await axios.post<SignInDTO>(endpoint, payload, {
      headers,
      baseURL: process.env.NEXT_PUBLIC_API_URL,
    });
    login(response.data.data.accessToken, response.data.data.user);

    return response.data;
  } catch (error) {
    console.error("Sign in error:", error);
    toast.error("Giriş yaparken bir hata oluştu");
    throw error;
  }
};

const useSignIn = (
  options?: UseMutationOptions<SignInDTO, unknown, LoginPayload>
) =>
  useMutation(
    options ? { ...options, mutationFn: signIn } : { mutationFn: signIn }
  );

export default useSignIn;
