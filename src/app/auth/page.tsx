import Image from "next/image";
import AuthForm from "@/features/auth/AuthForm";

export default function AuthPage() {
  return (
    <main className="grid min-h-screen grid-cols-1 md:grid-cols-2 bg-white">
      <section className="flex flex-col items-center justify-center gap-12">
        <Image
          src="/assets/logo.svg"
          alt="logo"
          width={122}
          height={30}
          priority
        />
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold">Sign In</h1>
          <span className="text-sm text-neutral-500">
            Welcome back! Please enter your details
          </span>
          <AuthForm mode="login" />
        </div>
      </section>

      <div className="relative hidden md:block">
        <Image
          src="/assets/login.svg"
          alt="promo"
          fill
          className="object-cover"
          priority
        />
      </div>
    </main>
  );
}
