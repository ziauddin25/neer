"use client";

import { useLang } from "@/components/providers";
import { Card } from "@/components/ui";
import { LOCALES, LOCALE_LABELS, type Locale } from "@/lib/i18n";

export default function SettingsPage() {
  const { t, locale, setLocale } = useLang();

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-bold">{t("dashboard.settings")}</h1>
      <Card className="mt-6 p-6">
        <h2 className="font-semibold">Language</h2>
        <div className="mt-3 flex gap-2">
          {LOCALES.map((l: Locale) => (
            <button
              key={l}
              type="button"
              onClick={() => setLocale(l)}
              className={`rounded-full px-5 py-2.5 text-[15px] font-semibold ${locale === l ? "bg-primary text-primary-foreground" : "bg-chip"}`}
            >
              {LOCALE_LABELS[l]}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Bangla is the default. Your choice is saved on this device.</p>
      </Card>
    </div>
  );
}
