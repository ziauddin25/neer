"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/providers";
import { isSaved, toggleSaved } from "@/lib/saved";

export function SaveButton({ listingId }: { listingId: string }) {
  const { t } = useLang();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isSaved(listingId));
  }, [listingId]);

  return (
    <button
      type="button"
      onClick={() => setSaved(toggleSaved(listingId))}
      className={`w-full rounded-full border px-5 py-2.5 text-[15px] font-semibold transition-colors ${
        saved ? "border-primary bg-primary/10 text-primary" : "border-border bg-surface hover:bg-chip"
      }`}
    >
      {saved ? `♥ ${t("properties.saved")}` : `♡ ${t("properties.save")}`}
    </button>
  );
}
