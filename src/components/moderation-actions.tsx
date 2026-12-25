"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLang } from "@/components/providers";
import type { AvailabilityStatus, ModerationStatus } from "@/lib/types";

export function ModerationActions({
  listingId,
  moderationStatus,
  availabilityStatus,
}: {
  listingId: string;
  moderationStatus?: ModerationStatus;
  availabilityStatus?: AvailabilityStatus;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function act(action: string) {
    let note: string | undefined;
    if (action === "reject" || action === "request_changes") {
      const input = window.prompt(t("admin.moderationNote"));
      if (!input || input.trim().length < 3) return;
      note = input.trim();
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/moderate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetType: "listing", id: listingId, action, note }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error?.message ?? "Action failed");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setBusy(false);
    }
  }

  const btn = "rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:bg-chip disabled:opacity-50";
  const ms = moderationStatus ?? "DRAFT";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {ms !== "PUBLISHED" ? (
        <button type="button" className={btn} disabled={busy} onClick={() => act("approve")}>
          {t("admin.approve")}
        </button>
      ) : null}
      {ms !== "REJECTED" ? (
        <button type="button" className={btn} disabled={busy} onClick={() => act("reject")}>
          {t("admin.reject")}
        </button>
      ) : null}
      {ms !== "NEEDS_CHANGES" ? (
        <button type="button" className={btn} disabled={busy} onClick={() => act("request_changes")}>
          {t("admin.requestChanges")}
        </button>
      ) : null}
      {availabilityStatus === "PENDING_CONFIRMATION" || availabilityStatus === "UNAVAILABLE" ? (
        <button type="button" className={btn} disabled={busy} onClick={() => act("confirm_availability")}>
          Confirm available
        </button>
      ) : null}
      {error ? <span className="text-xs text-danger">{error}</span> : null}
    </div>
  );
}
