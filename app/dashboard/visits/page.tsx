"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/providers";
import { Badge, Card, EmptyState } from "@/components/ui";
import { MOCK_LISTINGS } from "@/lib/api/mock/listings";
import type { DemoVisit } from "@/lib/api/mock/interactions";

const STATUS_TONES: Record<string, "neutral" | "primary" | "success" | "danger" | "warning"> = {
  REQUESTED: "primary",
  ACCEPTED: "success",
  RESCHEDULED: "warning",
  COMPLETED: "neutral",
  CANCELLED: "danger",
};

export default function VisitsPage() {
  const { t } = useLang();
  const [items, setItems] = useState<DemoVisit[] | null>(null);

  useEffect(() => {
    fetch("/api/visits")
      .then((r) => r.json())
      .then((body) => setItems(body.data ?? []))
      .catch(() => setItems([]));
  }, []);

  const listingTitle = (id: string) => MOCK_LISTINGS.find((l) => l.id === id)?.title ?? id;

  return (
    <div>
      <h1 className="text-2xl font-bold">{t("dashboard.visits")}</h1>
      <p className="mt-1 text-sm text-muted-foreground">Visit requests for properties you are interested in.</p>

      {items === null ? (
        <p className="mt-6 text-muted-foreground">{t("common.loading")}</p>
      ) : items.length === 0 ? (
        <div className="mt-6"><EmptyState title={t("dashboard.empty")} /></div>
      ) : (
        <div className="mt-6 space-y-3">
          {items.map((v) => (
            <Card key={v.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">
                    <Link href={`/properties/${v.listingId}`} className="hover:underline">{listingTitle(v.listingId)}</Link>
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {v.date} · {v.time}
                  </p>
                </div>
                <Badge tone={STATUS_TONES[v.status] ?? "neutral"}>{v.status}</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
