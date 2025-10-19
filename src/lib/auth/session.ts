import { deleteCookie, setCookie } from "@/actions/cookie-manager";
import { useAuthStore } from "@/store/auth";
import { UserModel } from "@/services/auth/model";

export const setClientCredential = async (newAccessToken: string) => {
  await setCookie("accesstoken", newAccessToken);
};

export const login = async (newAccessToken: string, user: UserModel) => {
  await setCookie("accesstoken", newAccessToken);

  useAuthStore.getState().setAuth(user, newAccessToken);
};

export const logout = async () => {
  await deleteCookie("accesstoken");

  useAuthStore.getState().clear();
};
