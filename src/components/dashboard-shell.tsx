"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useLang } from "@/components/providers";
import type { PublicUser } from "@/lib/auth/store";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", key: "dashboard.title", exact: true },
  { href: "/dashboard/properties", key: "dashboard.myProperties" },
  { href: "/dashboard/requests", key: "dashboard.myRequirements" },
  { href: "/dashboard/inquiries", key: "dashboard.inquiries" },
  { href: "/dashboard/visits", key: "dashboard.visits" },
  { href: "/dashboard/saved", key: "dashboard.saved" },
  { href: "/dashboard/profile", key: "dashboard.profile" },
  { href: "/dashboard/settings", key: "dashboard.settings" },
] as const;

export function DashboardShell({ children, user }: { children: ReactNode; user: PublicUser }) {
  const { t } = useLang();
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <div className="mx-auto flex max-w-6xl gap-6 px-4 py-8">
      <aside className="hidden w-56 shrink-0 md:block">
        <div className="mb-3 rounded-2xl border border-border bg-card px-4 py-3">
          <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
        <nav className="sticky top-24 space-y-1 rounded-2xl border border-border bg-card p-3">
          {NAV.map((item) => {
            const active = "exact" in item && item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors",
                  active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-chip hover:text-foreground",
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={logout}
            className="mt-2 block w-full rounded-xl px-4 py-2.5 text-left text-[15px] font-medium text-danger hover:bg-danger/10"
          >
            {t("nav.logout")}
          </button>
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Mobile nav */}
        <nav className="mb-6 flex gap-2 overflow-x-auto pb-2 md:hidden" aria-label="Dashboard">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-border bg-card px-4 py-2 text-sm font-medium"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </div>
  );
}
