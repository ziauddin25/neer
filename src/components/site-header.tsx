"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLang } from "@/components/providers";
import type { PublicUser } from "@/lib/auth/store";
import { LOCALE_LABELS, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLang();
  const next: Locale = locale === "bn" ? "en" : "bn";
  return (
    <button
      type="button"
      onClick={() => setLocale(next)}
      aria-label={locale === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
      className={cn(
        "flex items-center gap-1.5 rounded-full border border-border bg-surface px-6 py-3 text-[15px] font-semibold text-foreground transition-colors hover:bg-chip",
        className,
      )}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      {LOCALE_LABELS[locale]}
    </button>
  );
}

export function SiteHeader({ user }: { user?: PublicUser | null }) {
  const { t } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/properties", label: t("nav.findHome") },
    { href: "/requests", label: t("nav.homeRequests") },
    { href: "/how-it-works", label: t("nav.howItWorks") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="নীড় Neer" className="h-8 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-4 py-2 text-[15px] font-medium transition-colors hover:underline",
                pathname === item.href ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher />
          {user ? (
            <Link
              href="/dashboard"
              className="rounded-full px-4 py-2 text-[15px] font-semibold text-foreground transition-colors hover:bg-chip"
            >
              {t("nav.dashboard")}
            </Link>
          ) : null}
          <Link
            href="/dashboard/properties/new"
            className="rounded-full bg-primary px-6 py-3 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            {t("nav.postProperty")}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t("nav.close") : t("nav.menu")}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-border bg-background px-4 py-3 md:hidden" aria-label="Mobile">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-[15px] font-medium hover:bg-chip"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {user ? (
              <li>
                <Link href="/dashboard" onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-[15px] font-medium hover:bg-chip">
                  {t("nav.dashboard")}
                </Link>
              </li>
            ) : null}
            <li>
              <Link
                href="/dashboard/properties/new"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-full bg-primary px-4 py-3 text-center text-[15px] font-semibold text-primary-foreground"
              >
                {t("nav.postProperty")}
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  const { t } = useLang();
  const links = [
    { href: "/about", label: t("footer.about") },
    { href: "/how-it-works", label: t("footer.how") },
    { href: "/properties", label: t("footer.properties") },
    { href: "/requests", label: t("footer.requirements") },
    { href: "/how-it-works", label: t("footer.safety") },
    { href: "/contact", label: t("footer.contact") },
  ];

  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="নীড় Neer" className="h-8 w-auto" />
            <p className="mt-2 text-sm text-muted-foreground">{t("brand.tagline")}</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {links.map((l) => (
              <Link key={l.href + l.label} href={l.href} className="text-muted-foreground hover:text-foreground">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Neer. {t("footer.rights")}</p>
          <p>{t("footer.terms")}</p>
        </div>
      </div>
    </footer>
  );
}
