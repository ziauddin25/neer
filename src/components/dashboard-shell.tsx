"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  Bookmark,
  CalendarDays,
  ClipboardList,
  ExternalLink,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/components/providers";
import type { PublicUser } from "@/lib/auth/store";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  key: string;
  icon: LucideIcon;
  exact?: boolean;
}

interface NavGroup {
  labelKey: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    labelKey: "dashboard.group.overview",
    items: [{ href: "/dashboard", key: "dashboard.title", icon: LayoutDashboard, exact: true }],
  },
  {
    labelKey: "dashboard.group.manage",
    items: [
      { href: "/dashboard/properties", key: "dashboard.myProperties", icon: Home },
      { href: "/dashboard/requests", key: "dashboard.myRequirements", icon: ClipboardList },
      { href: "/dashboard/inquiries", key: "dashboard.inquiries", icon: MessageSquare },
      { href: "/dashboard/visits", key: "dashboard.visits", icon: CalendarDays },
      { href: "/dashboard/saved", key: "dashboard.saved", icon: Bookmark },
    ],
  },
  {
    labelKey: "dashboard.group.account",
    items: [
      { href: "/dashboard/profile", key: "dashboard.profile", icon: User },
      { href: "/dashboard/settings", key: "dashboard.settings", icon: Settings },
    ],
  },
];

const ALL_ITEMS = NAV_GROUPS.flatMap((g) => g.items);

function isActive(pathname: string, item: NavItem) {
  return item.exact ? pathname === item.href : pathname.startsWith(item.href);
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function NavList({ pathname, t, onNavigate }: { pathname: string; t: (k: string) => string; onNavigate?: () => void }) {
  return (
    <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4" aria-label="Dashboard">
      {NAV_GROUPS.map((group) => (
        <div key={group.labelKey}>
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t(group.labelKey)}
          </p>
          <ul className="space-y-1">
            {group.items.map((item) => {
              const active = isActive(pathname, item);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-chip hover:text-foreground",
                    )}
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={active ? 2.2 : 1.8} aria-hidden />
                    {t(item.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function SidebarFooter({ user, onLogout, t }: { user: PublicUser; onLogout: () => void; t: (k: string) => string }) {
  return (
    <div className="border-t border-border p-3">
      <div className="flex items-center gap-3 rounded-xl px-2 py-2">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          {initials(user.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          aria-label={t("nav.logout")}
          title={t("nav.logout")}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-danger/10 hover:text-danger"
        >
          <LogOut className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}

export function DashboardShell({ children, user }: { children: ReactNode; user: PublicUser }) {
  const { t } = useLang();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const current = ALL_ITEMS.find((item) => isActive(pathname, item));
  const pageTitle = current ? t(current.key) : t("dashboard.title");

  const sidebarBody = (
    <>
      <div className="flex h-16 items-center border-b border-border px-5">
        <Link href="/" aria-label="Neer — home" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="নীড় Neer" className="h-8 w-auto" />
        </Link>
      </div>
      <NavList pathname={pathname} t={t} onNavigate={() => setMobileOpen(false)} />
      <SidebarFooter user={user} onLogout={logout} t={t} />
    </>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-card lg:flex">
        {sidebarBody}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t("dashboard.title")}>
          <button
            type="button"
            aria-label={t("nav.close")}
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-foreground/40"
          />
          <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-card shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={t("nav.close")}
              className="absolute right-3 top-4 flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-chip"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            {sidebarBody}
          </aside>
        </div>
      ) : null}

      <div className="lg:pl-64">
        {/* Top header */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur lg:px-8">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={t("nav.menu")}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground lg:hidden"
          >
            <Menu className="h-4.5 w-4.5" aria-hidden />
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-base font-bold text-foreground">{pageTitle}</h1>
            <p className="hidden truncate text-xs text-muted-foreground sm:block">
              {t("dashboard.title")} · {user.email}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-chip sm:inline-flex"
            >
              {t("dashboard.viewSite")}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              {initials(user.name)}
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
