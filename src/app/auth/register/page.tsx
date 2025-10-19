import Image from "next/image";
import AuthForm from "@/features/auth/AuthForm";

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <section className="flex flex-col items-center justify-center gap-12">
        <Image
          src="/assets/logo.svg"
          alt="logo"
          width={122}
          height={30}
          priority
        />
        <div className="w-full max-w-sm">
          <h1 className="mb-6 text-2xl font-bold">Create new account</h1>
          <AuthForm mode="register" />
        </div>
      </section>

      <div className="relative hidden md:block">
        <Image
          src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1200"
          alt="promo"
          fill
          className="object-cover"
          priority
        />
      </div>
    </main>
  );
}
