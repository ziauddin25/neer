"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useLang } from "@/components/providers";
import { Button, Field, Input, Select, Textarea } from "@/components/ui";
import { AREAS } from "@/lib/api/mock/areas";
import type { HomeRequirement } from "@/lib/types";

export function RequirementForm({ initial }: { initial?: HomeRequirement }) {
  const { t } = useLang();
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [areas, setAreas] = useState<string[]>(initial?.preferredAreaIds ?? []);

  function toggleArea(id: string) {
    setAreas((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const payload = {
      budgetMin: Number(data.get("budgetMin")),
      budgetMax: Number(data.get("budgetMax")),
      bedrooms: Number(data.get("bedrooms")),
      preferredAreaIds: areas,
      moveInDate: String(data.get("moveInDate") ?? ""),
      urgency: data.get("urgency"),
      description: data.get("description"),
    };
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/requirements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Save failed");
      router.push("/dashboard/requests");
      router.refresh();
    } catch {
      setError(t("common.error"));
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 rounded-2xl border border-border bg-card p-6 sm:grid-cols-3">
        <Field label={`৳ ${t("requests.budget")} min`}>
          <Input name="budgetMin" type="number" min={0} required defaultValue={initial?.budgetMin} />
        </Field>
        <Field label={`৳ ${t("requests.budget")} max`}>
          <Input name="budgetMax" type="number" min={0} required defaultValue={initial?.budgetMax} />
        </Field>
        <Field label={t("requests.bedrooms")}>
          <Input name="bedrooms" type="number" min={1} max={10} required defaultValue={initial?.bedrooms} />
        </Field>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <p className="mb-3 text-sm font-semibold">{t("properties.filters.location")}</p>
        <div className="flex flex-wrap gap-2">
          {AREAS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => toggleArea(a.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${areas.includes(a.id) ? "bg-primary text-primary-foreground" : "bg-chip text-foreground hover:bg-rose/20"}`}
            >
              {a.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2">
        <Field label={t("requests.moveIn")}>
          <Input name="moveInDate" type="date" defaultValue={initial?.moveInDate ?? ""} />
        </Field>
        <Field label="Urgency">
          <Select name="urgency" required defaultValue={initial?.urgency ?? ""}>
            <option value="" disabled>—</option>
            <option value="immediate">Immediate</option>
            <option value="within_1_month">Within 1 month</option>
            <option value="within_3_months">Within 3 months</option>
            <option value="flexible">Flexible</option>
          </Select>
        </Field>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <Field label="Description">
          <Textarea name="description" required minLength={5} defaultValue={initial?.description} />
        </Field>
      </div>

      {error ? <p className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">{error}</p> : null}

      <div className="flex gap-3">
        <Button type="submit" disabled={saving || areas.length === 0}>
          {saving ? t("common.loading") : t("requests.postNew")}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>{t("common.back")}</Button>
      </div>
      {areas.length === 0 ? <p className="text-xs text-warning">Select at least one area.</p> : null}
    </form>
  );
}
