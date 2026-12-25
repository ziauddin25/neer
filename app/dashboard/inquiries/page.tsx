"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/providers";
import { Badge, Card, EmptyState } from "@/components/ui";
import { MOCK_LISTINGS } from "@/lib/api/mock/listings";
import type { DemoInquiry } from "@/lib/api/mock/interactions";

const STATUS_TONES: Record<string, "neutral" | "primary" | "success" | "danger"> = {
  NEW: "primary",
  RESPONDED: "success",
  CONTACT_SHARED: "success",
  CLOSED: "neutral",
  SPAM: "danger",
};

export default function InquiriesPage() {
  const { t } = useLang();
  const [items, setItems] = useState<DemoInquiry[] | null>(null);

  useEffect(() => {
    fetch("/api/inquiries")
      .then((r) => r.json())
      .then((body) => setItems(body.data ?? []))
      .catch(() => setItems([]));
  }, []);

  const listingTitle = (id?: string) => MOCK_LISTINGS.find((l) => l.id === id)?.title ?? id ?? "—";

  return (
    <div>
      <h1 className="text-2xl font-bold">{t("dashboard.inquiries")}</h1>
      <p className="mt-1 text-sm text-muted-foreground">Sent and received inquiry requests. Contact details stay private until shared.</p>

      {items === null ? (
        <p className="mt-6 text-muted-foreground">{t("common.loading")}</p>
      ) : items.length === 0 ? (
        <div className="mt-6"><EmptyState title={t("dashboard.empty")} /></div>
      ) : (
        <div className="mt-6 space-y-3">
          {items.map((inq) => (
            <Card key={inq.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{listingTitle(inq.listingId)}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {inq.direction === "sent" ? "Sent" : "Received"} · {new Date(inq.createdAt).toLocaleDateString()}
                  </p>
                  <p className="mt-2 text-sm">{inq.message}</p>
                </div>
                <Badge tone={STATUS_TONES[inq.status] ?? "neutral"}>{inq.status}</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}

      <p className="mt-6 text-sm">
        <Link href="/properties" className="font-semibold text-primary hover:underline">{t("properties.title")} →</Link>
      </p>
    </div>
  );
}
