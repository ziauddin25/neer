"use client";

import { useLang } from "@/components/providers";
import { Card } from "@/components/ui";
import { AREAS } from "@/lib/api/mock/areas";

const inputClass = "rounded-xl border border-border bg-surface px-4 py-2.5 text-[15px]";

export function SearchPanel({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  return (
    <Card className={compact ? "p-4" : "p-5 md:p-6"}>
      {!compact && <h2 className="text-lg font-semibold">{t("home.search.title")}</h2>}
      <form action="/properties" method="get" className={compact ? "mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" : "mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"}>
        <select name="area" className={inputClass} defaultValue="" aria-label={t("properties.filters.location")}>
          <option value="">{t("properties.filters.location")} — {t("properties.filters.any")}</option>
          {AREAS.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
        <input name="minPrice" type="number" min={0} placeholder={t("properties.filters.minRent")} className={inputClass} />
        <input name="maxPrice" type="number" min={0} placeholder={t("properties.filters.maxRent")} className={inputClass} />
        <select name="bedrooms" className={inputClass} defaultValue="" aria-label={t("properties.filters.bedrooms")}>
          <option value="">{t("properties.filters.bedrooms")} — {t("properties.filters.any")}</option>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
        {!compact && (
          <button type="submit" className="rounded-full bg-primary px-5 py-2.5 text-[15px] font-semibold text-primary-foreground hover:bg-primary-hover">
            {t("properties.filters.apply")}
          </button>
        )}
        {compact && (
          <button type="submit" className="rounded-full bg-primary px-5 py-2.5 text-[15px] font-semibold text-primary-foreground hover:bg-primary-hover sm:col-span-2 lg:col-span-1">
            {t("properties.filter")}
          </button>
        )}
      </form>
    </Card>
  );
}
