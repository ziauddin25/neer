import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";

export const dynamic = "force-dynamic";

export default function RegisterPage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-1 items-center justify-center px-4 py-16">
      <Suspense>
        <AuthForm mode="register" />
      </Suspense>
    </main>
  );
}
