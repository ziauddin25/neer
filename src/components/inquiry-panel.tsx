"use client";

import { useState, type FormEvent } from "react";
import { useLang } from "@/components/providers";
import { Button, Field, Input, Textarea } from "@/components/ui";

type Mode = "inquiry" | "visit";

export function InquiryPanel({ listingId, listingTitle }: { listingId: string; listingTitle: string }) {
  const { t } = useLang();
  const [mode, setMode] = useState<Mode>("inquiry");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(mode === "inquiry" ? "/api/inquiries" : "/api/visits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listingId,
          name: data.get("name"),
          phone: data.get("phone"),
          message: data.get("message"),
          date: data.get("date"),
          time: data.get("time"),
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
        {mode === "inquiry" ? t("inquiry.success") : t("visit.success")}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex rounded-full bg-chip p-1 text-sm font-semibold">
        {(["inquiry", "visit"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`flex-1 rounded-full px-3 py-2 transition-colors ${mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >
            {m === "inquiry" ? t("property.details.inquire") : t("property.details.visit")}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <p className="text-xs text-muted-foreground">
          {listingTitle} — {t("property.details.contactPrivacy")}
        </p>
        <Field label={t("inquiry.name")}>
          <Input name="name" required />
        </Field>
        <Field label={t("inquiry.phone")}>
          <Input name="phone" type="tel" required />
        </Field>
        {mode === "inquiry" ? (
          <Field label={t("inquiry.message")}>
            <Textarea name="message" required />
          </Field>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <Field label={t("visit.date")}>
              <Input name="date" type="date" required />
            </Field>
            <Field label={t("visit.time")}>
              <Input name="time" type="time" required />
            </Field>
          </div>
        )}
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={status === "sending"}>
          {mode === "inquiry" ? t("inquiry.submit") : t("visit.submit")}
        </Button>
      </form>
    </div>
  );
}
