"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  User,
} from "lucide-react";
import { useLang } from "@/components/providers";
import type { PublicUser } from "@/lib/auth/store";
import { LOCALE_LABELS, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function UserMenu({ user }: { user: PublicUser }) {
  const { t } = useLang();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  async function logout() {
    setOpen(false);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const items = [
    { href: "/dashboard", label: t("nav.dashboard"), icon: LayoutDashboard },
    { href: "/dashboard/properties/new", label: t("nav.postProperty"), icon: Plus },
    { href: "/dashboard/profile", label: t("dashboard.profile"), icon: User },
    { href: "/dashboard/settings", label: t("dashboard.settings"), icon: Settings },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={user.name}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground transition-transform hover:scale-105"
      >
        {initials(user.name)}
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
        >
          <div className="border-b border-border px-4 py-3">
            <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          </div>
          <ul className="p-1.5">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[15px] font-medium text-foreground transition-colors hover:bg-chip"
                  >
                    <Icon className="h-4 w-4 text-muted-foreground" aria-hidden />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-border p-1.5">
            <button
              type="button"
              role="menuitem"
              onClick={logout}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-[15px] font-medium text-danger transition-colors hover:bg-danger/10"
            >
              <LogOut className="h-4 w-4" aria-hidden />
              {t("nav.logout")}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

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
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    setOpen(false);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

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
          <Link
            href="/dashboard/properties/new"
            className="rounded-full bg-primary px-6 py-3 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            {t("nav.postProperty")}
          </Link>
          {user ? <UserMenu user={user} /> : null}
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
              <>
                <li>
                  <Link href="/dashboard" onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-[15px] font-medium hover:bg-chip">
                    {t("nav.dashboard")}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={logout}
                    className="block w-full rounded-xl px-4 py-3 text-left text-[15px] font-medium text-danger hover:bg-danger/10"
                  >
                    {t("nav.logout")}
                  </button>
                </li>
              </>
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
  const cols = [
    [
      { href: "/properties", label: t("nav.findHome") },
      { href: "/requests", label: t("footer.requirements") },
      { href: "/locations", label: t("footer.locations") },
    ],
    [
      { href: "/about", label: t("footer.about") },
      { href: "/how-it-works", label: t("footer.how") },
      { href: "/contact", label: t("footer.contact") },
    ],
    [{ href: "/terms", label: t("footer.terms") }],
  ];

  const socials = [
    {
      label: "Facebook",
      href: "#",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: "#",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      label: "YouTube",
      href: "#",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="footer-burgundy relative mt-16 overflow-hidden bg-primary py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2rem]">
        {/* Upper cream content */}
        <div className="bg-background px-6 pb-16 pt-10 sm:px-10 sm:pb-20 sm:pt-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-sm">
              <Link href="/" aria-label="নীড় Neer — home">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo.png" alt="নীড় Neer" className="h-10 w-auto" />
              </Link>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{t("brand.tagline")}</p>
            </div>
            <nav className="grid grid-cols-2 gap-x-12 gap-y-6 text-[15px] sm:grid-cols-3">
              {cols.map((col, i) => (
                <div key={i} className="flex flex-col gap-3">
                  {col.map((l) => (
                    <Link
                      key={l.href + l.label}
                      href={l.href}
                      className="text-muted-foreground transition-colors hover:text-foreground hover:underline"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Illustrated neighborhood — provided artwork */}
        <div className="relative h-[320px] sm:h-[420px]">
          {/* oversized brand word behind the artwork */}
          <span
            aria-hidden
            className="absolute -top-10 bottom-0 left-0 right-0 z-0 flex select-none items-center justify-center font-bold leading-none text-rose/20"
            style={{ fontSize: "clamp(5rem, 17vw, 12rem)" }}
          >
            নীড়
          </span>

          {/* residential landscape image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/footer-neighborhood.png"
            alt=""
            className="absolute inset-0 z-10 h-full w-full object-cover object-[50%_58%]"
          />

          {/* surface fade at top so image blends into cream section */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[55%] bg-gradient-to-b from-background via-background/60 to-transparent" />
          {/* subtle burgundy integration overlay at bottom */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-[#770101]/20" />
          <div
            className="pointer-events-none absolute inset-0 z-10"
            style={{ background: "radial-gradient(60% 80% at 78% 20%, hsl(var(--rose) / 0.12), transparent 65%)" }}
          />

          {/* ambient animated clouds + birds */}
          <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
            <g className="fsc-cloud fsc-cloud-a" fill="#FFFFFF" opacity="0.75">
              <ellipse cx="200" cy="60" rx="48" ry="15" />
              <ellipse cx="234" cy="52" rx="32" ry="12" />
            </g>
            <g className="fsc-cloud fsc-cloud-b" fill="#FFFFFF" opacity="0.55">
              <ellipse cx="880" cy="105" rx="56" ry="14" />
              <ellipse cx="918" cy="96" rx="34" ry="11" />
            </g>
            <g className="fsc-bird" stroke="#F5EEE7" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.8">
              <path d="M430 84 q8 -8 16 0 q8 -8 16 0" />
              <path d="M512 56 q6 -6 12 0 q6 -6 12 0" />
            </g>
            <g className="fsc-bird" stroke="#9F7070" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" style={{ animationDelay: "-6s" }}>
              <path d="M240 130 q7 -7 14 0 q7 -7 14 0" />
              <path d="M306 108 q5 -5 10 0 q5 -5 10 0" />
            </g>
            <g className="fsc-bird" stroke="#F5EEE7" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" style={{ animationDelay: "-11s" }}>
              <path d="M1010 70 q6 -6 12 0 q6 -6 12 0" />
              <path d="M1078 96 q5 -5 10 0 q5 -5 10 0" />
              <path d="M1140 60 q4 -4 8 0 q4 -4 8 0" />
            </g>
            <g className="fsc-bird" stroke="#9F7070" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.55" style={{ animationDelay: "-3s" }}>
              <path d="M680 150 q5 -5 10 0 q5 -5 10 0" />
            </g>
          </svg>

          {/* Floating copyright + socials pill */}
          <div className="absolute bottom-5 left-1/2 z-20 flex w-[min(92vw,560px)] -translate-x-1/2 items-center justify-between gap-4 rounded-full bg-surface px-5 py-2.5 shadow-xl ring-1 ring-foreground/5">
            <p className="whitespace-nowrap text-xs font-medium text-foreground/80">
              © {new Date().getFullYear()} Neer. {t("footer.rights")}
            </p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}
