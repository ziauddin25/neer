"use client";

import { useLang } from "@/components/providers";
import type { ListRequirementsQuery } from "@/lib/api/queries";
import type { Area } from "@/lib/types";

const inputClass = "rounded-xl border border-border bg-surface px-4 py-2.5 text-[15px]";

export function RequestsFilters({
  areas,
  query,
}: {
  areas: Area[];
  query: ListRequirementsQuery;
}) {
  const { t } = useLang();

  return (
    <form action="/requests" method="get" className="grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-5">
      <input
        name="q"
        type="search"
        defaultValue={query.q ?? ""}
        placeholder={t("properties.searchPlaceholder")}
        className={inputClass}
      />
      <select name="area" className={inputClass} defaultValue={query.areaId ?? ""}>
        <option value="">
          {t("properties.filters.location")} — {t("properties.filters.any")}
        </option>
        {areas.map((a) => (
          <option key={a.id} value={a.id}>{a.name}</option>
        ))}
      </select>
      <input
        name="minBudget"
        type="number"
        min={0}
        defaultValue={query.minBudget ?? ""}
        placeholder={`৳ ${t("requests.filters.minBudget")}`}
        className={inputClass}
      />
      <input
        name="maxBudget"
        type="number"
        min={0}
        defaultValue={query.maxBudget ?? ""}
        placeholder={`৳ ${t("requests.filters.maxBudget")}`}
        className={inputClass}
      />
      <select name="bedrooms" className={inputClass} defaultValue={query.bedrooms?.toString() ?? ""}>
        <option value="">
          {t("properties.filters.bedrooms")} — {t("properties.filters.any")}
        </option>
        {[1, 2, 3, 4].map((n) => (
          <option key={n} value={n}>{n} {t("common.bed")}</option>
        ))}
      </select>
      <div className="sm:col-span-2 lg:col-span-5">
        <button type="submit" className="rounded-full bg-primary px-6 py-2.5 text-[15px] font-semibold text-primary-foreground hover:bg-primary-hover">
          {t("properties.filters.apply")}
        </button>
      </div>
    </form>
  );
}
