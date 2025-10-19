"use client";

import { useForm } from "react-hook-form";
import Button from "@/components/ui/Button";
import TextField from "@/components/ui/TextField";
import { useAuthStore } from "@/store/auth";
import { useRouter } from "next/navigation";
import useSignUp, { SignUpPayload } from "@/services/auth/signup";
import useSignIn, { LoginPayload } from "@/services/auth/signin";

type Mode = "login" | "register";

export default function AuthForm({ mode }: { mode: Mode }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const setAuth = useAuthStore((s) => s.setAuth);
  const router = useRouter();

  const { mutate: signIn } = useSignIn({
    onSuccess: (data) => {
      setAuth(data.data.user, data.data.accessToken);
      router.push("/dashboard");
    },
  });

  const { mutate: signUp } = useSignUp({
    onSuccess: (data) => {
      if (data.success) {
        router.push("/auth");
      }
    },
  });

  return (
    <form
      onSubmit={handleSubmit((data) =>
        mode === "login"
          ? signIn(data as LoginPayload)
          : signUp(data as SignUpPayload)
      )}
      className="space-y-4 mt-6"
    >
      {mode === "register" && (
        <TextField
          label="Full Name"
          {...register("fullName", { required: true })}
          error={errors.fullName && "Zorunlu"}
        />
      )}
      <TextField
        label="Email"
        type="email"
        {...register("email", { required: true })}
        error={errors.email && "Zorunlu"}
      />
      <TextField
        label="Password"
        type="password"
        {...register("password", { required: true })}
        error={errors.password && "Zorunlu"}
      />

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {mode === "login" ? "Sign In" : "Create Account"}
      </Button>

      {mode === "login" && (
        <p className="text-sm text-neutral-500">
          Don’t have an account?{" "}
          <a className="underline" href="/auth/register">
            Sign up
          </a>
        </p>
      )}
      {mode === "register" && (
        <p className="text-sm text-neutral-500">
          Already have an account?{" "}
          <a className="underline" href="/auth">
            Sign in
          </a>
        </p>
      )}
    </form>
  );
}
