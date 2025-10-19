// src/services/auth.ts

import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";
import { SignUpDTO } from "./types";

export type SignUpPayload = {
  fullName: string;
  email: string;
  password: string;
};

const signUp = async (payload: SignUpPayload): Promise<SignUpDTO> => {
  try {
    const endpoint = "/users/register";

    const headers = {
      "Content-Type": "application/json",
    };

    const response = await axios.post<SignUpDTO>(endpoint, payload, {
      headers,
      baseURL: process.env.NEXT_PUBLIC_API_URL,
    });

    return response.data;
  } catch (error) {
    console.error("Sign up error:", error);
    toast.error("Kayıt olurken bir hata oluştu");
    throw error;
  }
};

const useSignUp = (
  options?: UseMutationOptions<SignUpDTO, unknown, SignUpPayload>
) =>
  useMutation(
    options ? { ...options, mutationFn: signUp } : { mutationFn: signUp }
  );

export default useSignUp;
