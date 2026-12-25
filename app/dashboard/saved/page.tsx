"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/providers";
import { ButtonLink, EmptyState } from "@/components/ui";
import { PropertyCard } from "@/components/marketplace";
import { getSavedIds } from "@/lib/saved";
import { MOCK_LISTINGS } from "@/lib/api/mock/listings";

export default function SavedPage() {
  const { t } = useLang();
  const [ids, setIds] = useState<string[] | null>(null);

  useEffect(() => {
    setIds(getSavedIds());
  }, []);

  const listings = (ids ?? [])
    .map((id) => MOCK_LISTINGS.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <div>
      <h1 className="text-2xl font-bold">{t("dashboard.saved")}</h1>
      {ids === null ? (
        <p className="mt-6 text-muted-foreground">{t("common.loading")}</p>
      ) : listings.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={t("dashboard.empty")}
            action={<ButtonLink href="/properties">{t("properties.title")}</ButtonLink>}
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <PropertyCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
