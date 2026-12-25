"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useLang } from "@/components/providers";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", key: "admin.overview", exact: true },
  { href: "/admin/properties", key: "admin.properties" },
  { href: "/admin/requests", key: "admin.requests" },
  { href: "/admin/users", key: "admin.users" },
  { href: "/admin/verifications", key: "admin.verifications" },
  { href: "/admin/inquiries", key: "admin.inquiries" },
  { href: "/admin/visits", key: "admin.visits" },
  { href: "/admin/reports", key: "admin.reports" },
  { href: "/admin/audit-logs", key: "admin.auditLogs" },
] as const;

export function AdminShell({ children }: { children: ReactNode }) {
  const { t } = useLang();
  const pathname = usePathname();

  return (
    <div className="mx-auto flex max-w-7xl gap-6 px-4 py-8">
      <aside className="hidden w-56 shrink-0 lg:block">
        <nav className="sticky top-24 space-y-1 rounded-2xl border border-border bg-card p-3">
          <p className="px-4 pb-2 pt-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            {t("admin.title")}
          </p>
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
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <nav className="mb-6 flex gap-2 overflow-x-auto pb-2 lg:hidden" aria-label="Admin">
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
