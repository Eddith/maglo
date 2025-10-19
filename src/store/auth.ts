import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = { id: string; fullName: string; email: string } | null;

type AuthState = {
  user: User;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  clear: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setAuth: (user, token) => {
        set({ user, token });
      },
      clear: () => {
        set({ user: null, token: null });
      },
    }),
    { name: "maglo-auth" }
  )
);
