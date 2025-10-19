"use client";

import { redirect } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "@/store/auth";

export default function Home() {
  useEffect(() => {
    const accessToken = useAuthStore.getState().token || null;
    if (accessToken) {
      redirect("/dashboard");
    } else {
      redirect("/auth");
    }
  }, []);
}
