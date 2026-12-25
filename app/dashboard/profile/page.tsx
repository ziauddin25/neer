"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLang } from "@/components/providers";
import { Button, Card, Field, Input } from "@/components/ui";

interface Me {
  id: string;
  name: string;
  email: string;
}

export default function ProfilePage() {
  const { t } = useLang();
  const [me, setMe] = useState<Me | null>(null);
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((body) => {
        if (body?.data) {
          setMe(body.data);
          setName(body.data.name ?? "");
        }
      })
      .catch(() => {});
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = await fetch("/api/auth/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (res.ok) {
      const body = await res.json();
      setMe(body.data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-bold">{t("dashboard.profile")}</h1>
      <Card className="mt-6 p-6">
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label={t("auth.register.name")}>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label={t("auth.login.email")}>
            <Input type="email" value={me?.email ?? ""} disabled />
          </Field>
          <Button type="submit" disabled={!me}>{saved ? "Saved ✓" : "Save"}</Button>
        </form>
      </Card>
    </div>
  );
}
