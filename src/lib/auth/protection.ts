import { redirect } from "next/navigation";
import { getCookie } from "@/actions/cookie-manager";

export const preventUnauthorizedAccess = async (): Promise<void> => {
  const store = await getCookie("accesstoken");
  if (!store?.value) {
    redirect("/auth");
  }
};
