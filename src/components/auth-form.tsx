"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useLang } from "@/components/providers";
import { Button, Card, Field, Input } from "@/components/ui";

const ERROR_KEYS: Record<string, string> = {
  INVALID_CREDENTIALS: "auth.error.invalid",
  EMAIL_TAKEN: "auth.error.emailTaken",
  INVALID_INPUT: "auth.error.invalidInput",
};

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const { t } = useLang();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/dashboard";
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          password: String(data.get("password") ?? ""),
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(t(ERROR_KEYS[body.error] ?? "common.error"));
        return;
      }
      router.push(next);
      router.refresh();
    } catch {
      setError(t("common.error"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-md p-6 md:p-8">
      <h1 className="text-2xl font-bold">
        {mode === "login" ? t("auth.login.title") : t("auth.register.title")}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {mode === "login" ? t("auth.login.subtitle") : t("auth.register.subtitle")}
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        {mode === "register" ? (
          <Field label={t("auth.register.name")}>
            <Input name="name" autoComplete="name" />
          </Field>
        ) : null}
        <Field label={t("auth.login.email")}>
          <Input name="email" type="email" required autoComplete="email" />
        </Field>
        <Field label={t("auth.login.password")}>
          <Input name="password" type="password" required minLength={6} autoComplete={mode === "login" ? "current-password" : "new-password"} />
        </Field>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? t("common.loading") : mode === "login" ? t("auth.login.submit") : t("auth.register.submit")}
        </Button>
      </form>
      {mode === "login" ? (
        <div className="mt-4 space-y-2 text-center text-sm">
          <p>
            <Link href="/forgot-password" className="font-semibold text-primary hover:underline">
              {t("auth.forgot.title")}
            </Link>
          </p>
          <p className="text-muted-foreground">
            {t("auth.login.noAccount")}{" "}
            <Link href={next.startsWith("/") ? `/register?next=${encodeURIComponent(next)}` : "/register"} className="font-semibold text-primary hover:underline">
              {t("auth.login.register")}
            </Link>
          </p>
        </div>
      ) : (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          <Link href="/login" className="font-semibold text-primary hover:underline">
            {t("auth.login.title")}
          </Link>
        </p>
      )}
    </Card>
  );
}
