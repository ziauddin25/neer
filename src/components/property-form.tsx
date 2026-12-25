"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useLang } from "@/components/providers";
import { Button, Field, Input, Select, Textarea } from "@/components/ui";
import { AREAS } from "@/lib/api/mock/areas";
import type { PropertyListing } from "@/lib/types";

export function PropertyForm({ initial }: { initial?: PropertyListing }) {
  const { t } = useLang();
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const isEdit = Boolean(initial);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const payload = {
      title: data.get("title"),
      description: data.get("description"),
      areaId: data.get("areaId"),
      locationDetail: data.get("locationDetail"),
      priceMonthly: Number(data.get("priceMonthly")),
      bedrooms: Number(data.get("bedrooms")),
      bathrooms: Number(data.get("bathrooms")),
      areaSqft: Number(data.get("areaSqft")),
      furnishing: data.get("furnishing"),
      propertyType: data.get("propertyType") || undefined,
      rentalCategory: data.get("rentalCategory") || undefined,
      availableFrom: data.get("availableFrom"),
    };
    setSaving(true);
    setError("");
    try {
      const res = await fetch(isEdit ? `/api/listings/${initial!.id}` : "/api/listings", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error?.message ?? "Save failed");
      }
      router.push("/dashboard/properties");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("common.error"));
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 rounded-2xl border border-border bg-card p-6">
        <Field label="Title">
          <Input name="title" required minLength={3} defaultValue={initial?.title} />
        </Field>
        <Field label="Description">
          <Textarea name="description" required minLength={10} defaultValue={initial?.description} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t("properties.filters.location")}>
            <Select name="areaId" required defaultValue={initial?.areaId ?? ""} disabled={isEdit}>
              <option value="" disabled>—</option>
              {AREAS.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </Select>
          </Field>
          <Field label="Location detail (block/road)">
            <Input name="locationDetail" required defaultValue={initial?.locationDetail} />
          </Field>
        </div>
      </div>

      <div className="grid gap-5 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2">
        <Field label={`৳ ${t("property.details.rent")} / ${t("properties.perMonth")}`}>
          <Input name="priceMonthly" type="number" min={1} required defaultValue={initial?.priceMonthly} />
        </Field>
        <Field label={t("properties.availableFrom")}>
          <Input name="availableFrom" type="date" required defaultValue={initial?.availableFrom} />
        </Field>
        <Field label={t("properties.bedrooms")}>
          <Input name="bedrooms" type="number" min={1} max={10} required defaultValue={initial?.bedrooms} />
        </Field>
        <Field label={t("properties.bathrooms")}>
          <Input name="bathrooms" type="number" min={1} max={10} required defaultValue={initial?.bathrooms} />
        </Field>
        <Field label={t("properties.areaSqft")}>
          <Input name="areaSqft" type="number" min={1} required defaultValue={initial?.areaSqft} />
        </Field>
        <Field label={t("properties.furnishing")}>
          <Select name="furnishing" required defaultValue={initial?.furnishing ?? ""}>
            <option value="" disabled>—</option>
            <option value="unfurnished">{t("properties.unfurnished")}</option>
            <option value="semi-furnished">{t("properties.semiFurnished")}</option>
            <option value="fully-furnished">{t("properties.furnished")}</option>
          </Select>
        </Field>
        <Field label="Property type">
          <Select name="propertyType" defaultValue={initial?.propertyType ?? ""}>
            <option value="">—</option>
            <option value="apartment">Apartment</option>
            <option value="family_house">Family house</option>
            <option value="single_room">Single room</option>
            <option value="office">Office</option>
            <option value="sublet">Sublet</option>
          </Select>
        </Field>
        <Field label="Rental category">
          <Select name="rentalCategory" defaultValue={initial?.rentalCategory ?? ""}>
            <option value="">—</option>
            <option value="family">Family</option>
            <option value="bachelor">Bachelor</option>
            <option value="sublet">Sublet</option>
            <option value="office">Office</option>
          </Select>
        </Field>
      </div>

      {error ? <p className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">{error}</p> : null}

      <div className="flex gap-3">
        <Button type="submit" disabled={saving}>{saving ? t("common.loading") : isEdit ? "Save changes" : t("dashboard.newProperty")}</Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>{t("common.back")}</Button>
      </div>
      <p className="text-xs text-muted-foreground">New listings go to PENDING_REVIEW — an admin approves before they appear publicly.</p>
    </form>
  );
}
