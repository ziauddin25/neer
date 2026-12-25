import bn from "./bn";
import en from "./en";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./config";

const DICTIONARIES: Record<Locale, Record<string, string>> = { bn, en };

export function translate(locale: Locale, key: string): string {
  return DICTIONARIES[locale][key] ?? DICTIONARIES[DEFAULT_LOCALE][key] ?? key;
}

export function resolveLocale(value: string | undefined | null): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export { DEFAULT_LOCALE, LOCALES, LOCALE_LABELS, isLocale } from "./config";
export type { Locale } from "./config";
