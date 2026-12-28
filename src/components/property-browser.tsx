"use client";

import { useRouter } from "next/navigation";
import { useLang } from "@/components/providers";
import { PropertyCard } from "@/components/marketplace";
import { EmptyState } from "@/components/ui";
import type { ListListingsQuery } from "@/lib/api/queries";
import type { Area, PropertyListing } from "@/lib/types";

const inputClass = "rounded-xl border border-border bg-surface px-4 py-2.5 text-[15px]";

export function PropertyBrowser({
  listings,
  areas,
  query,
  total,
}: {
  listings: PropertyListing[];
  areas: Area[];
  query: ListListingsQuery;
  total?: number;
}) {
  const { t } = useLang();
  const router = useRouter();

  return (
    <div>
      {/* Filter bar — plain GET form, works without JS */}
      <form
        action="/properties"
        method="get"
        className="grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <input
          name="q"
          type="search"
          defaultValue={query.q ?? ""}
          placeholder={t("properties.searchPlaceholder")}
          className={inputClass}
        />
        <select name="area" className={inputClass} defaultValue={query.areaId ?? ""}>
          <option value="">{t("properties.filters.location")} — {t("properties.filters.any")}</option>
          {areas.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
        <select name="bedrooms" className={inputClass} defaultValue={query.bedrooms?.toString() ?? ""}>
          <option value="">{t("properties.filters.bedrooms")} — {t("properties.filters.any")}</option>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>{n} {t("common.bed")}</option>
          ))}
        </select>
        <select name="furnishing" className={inputClass} defaultValue={query.furnishing ?? ""}>
          <option value="">{t("properties.filters.furnishing")} — {t("properties.filters.any")}</option>
          <option value="furnished">{t("properties.furnished")}</option>
          <option value="semi-furnished">{t("properties.semiFurnished")}</option>
          <option value="unfurnished">{t("properties.unfurnished")}</option>
        </select>
        <input name="minPrice" type="number" min={0} defaultValue={query.minPrice ?? ""} placeholder={`৳ ${t("properties.filters.minRent")}`} className={inputClass} />
        <input name="maxPrice" type="number" min={0} defaultValue={query.maxPrice ?? ""} placeholder={`৳ ${t("properties.filters.maxRent")}`} className={inputClass} />
        <select name="propertyType" className={inputClass} defaultValue={query.propertyType ?? ""}>
          <option value="">{t("properties.title")} — {t("properties.filters.any")}</option>
          <option value="apartment">Apartment</option>
          <option value="family_house">Family house</option>
          <option value="single_room">Single room</option>
        </select>
        <select name="sort" className={inputClass} defaultValue={query.sort ?? "newest"} onChange={(e) => e.currentTarget.form?.requestSubmit()}>
          <option value="newest">{t("properties.sortNewest")}</option>
          <option value="price_asc">{t("properties.sortPriceAsc")}</option>
          <option value="price_desc">{t("properties.sortPriceDesc")}</option>
        </select>
        <div className="flex gap-2 sm:col-span-2 lg:col-span-4">
          <button type="submit" className="rounded-full bg-primary px-6 py-2.5 text-[15px] font-semibold text-primary-foreground hover:bg-primary-hover">
            {t("properties.filters.apply")}
          </button>
          <button
            type="button"
            onClick={() => router.push("/properties")}
            className="rounded-full border border-border bg-surface px-6 py-2.5 text-[15px] font-semibold hover:bg-chip"
          >
            {t("properties.filters.reset")}
          </button>
        </div>
      </form>

      <p className="mt-6 text-sm text-muted-foreground">
        {total ?? listings.length} {t("properties.results")}
      </p>

      {listings.length === 0 ? (
        <div className="mt-4">
          <EmptyState title={t("properties.empty")} />
        </div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <PropertyCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
