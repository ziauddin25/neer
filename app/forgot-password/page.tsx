"use client";

import Link from "next/link";
import { useLang } from "@/components/providers";
import { Button, Card, Field, Input } from "@/components/ui";

export default function ForgotPasswordPage() {
  const { t } = useLang();
  return (
    <main className="mx-auto flex max-w-6xl flex-1 items-center justify-center px-4 py-16">
      <Card className="w-full max-w-md p-6 md:p-8">
        <h1 className="text-2xl font-bold">{t("auth.forgot.title")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("auth.forgot.body")}</p>
        <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <Field label={t("auth.login.email")}>
            <Input name="email" type="email" required />
          </Field>
          <Button type="submit" className="w-full">{t("auth.forgot.submit")}</Button>
        </form>
        <p className="mt-4 text-center text-sm">
          <Link href="/login" className="font-semibold text-primary hover:underline">{t("auth.login.title")}</Link>
        </p>
      </Card>
    </main>
  );
}
