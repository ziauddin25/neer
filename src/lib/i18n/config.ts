export type Locale = "bn" | "en";

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALES: Locale[] = ["bn", "en"];

export const LOCALE_LABELS: Record<Locale, string> = {
  bn: "বাংলা",
  en: "English",
};

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "bn" || value === "en";
}
