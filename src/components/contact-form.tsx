"use client";

import { useState, type FormEvent } from "react";
import { useLang } from "@/components/providers";
import { Button, Field, Input, Textarea } from "@/components/ui";

export function ContactForm() {
  const { t } = useLang();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
      setError(t("common.error"));
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-success/30 bg-success/10 p-5 text-sm font-medium text-success">
        {t("contact.success")}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Field label={t("contact.name")}>
        <Input name="name" required />
      </Field>
      <Field label={t("contact.emailLabel")}>
        <Input name="email" type="email" required />
      </Field>
      <Field label={t("contact.message")}>
        <Textarea name="message" required />
      </Field>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={status === "sending"}>
        {t("contact.submit")}
      </Button>
    </form>
  );
}
