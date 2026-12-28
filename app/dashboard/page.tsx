import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  CalendarDays,
  ClipboardList,
  Home,
  MessageSquare,
  Plus,
} from "lucide-react";
import { Tx } from "@/components/providers";
import { Badge, ButtonLink, Card } from "@/components/ui";
import { USER_LISTINGS, USER_REQUIREMENTS, MOCK_LISTINGS } from "@/lib/api/mock/listings";
import { getSessionUser } from "@/lib/auth/session";
import { listInquiriesForUser, listVisitsForUser } from "@/lib/services/interactions";

export const dynamic = "force-dynamic";

const listingTitle = (id?: string) => MOCK_LISTINGS.find((l) => l.id === id)?.title ?? "—";

export default async function DashboardPage() {
  const user = await getSessionUser();
  const inquiries = user ? listInquiriesForUser(user) : [];
  const visits = user ? listVisitsForUser(user) : [];

  const stats = [
    { label: "dashboard.myProperties", value: USER_LISTINGS.length, href: "/dashboard/properties", icon: Home },
    { label: "dashboard.myRequirements", value: USER_REQUIREMENTS.length, href: "/dashboard/requests", icon: ClipboardList },
    { label: "dashboard.inquiries", value: inquiries.length, href: "/dashboard/inquiries", icon: MessageSquare },
    { label: "dashboard.visits", value: visits.length, href: "/dashboard/visits", icon: CalendarDays },
  ];

  const activity = [
    ...inquiries.map((i) => ({
      id: i.id,
      kind: "inquiry" as const,
      title: listingTitle(i.listingId),
      detailKey: i.direction === "sent" ? "dashboard.activity.sentInquiry" : "dashboard.activity.newInquiry",
      status: i.status,
      at: i.createdAt,
    })),
    ...visits.map((v) => ({
      id: v.id,
      kind: "visit" as const,
      title: listingTitle(v.listingId),
      detailKey: "dashboard.activity.visit",
      detailSuffix: ` · ${v.date} ${v.time}`,
      status: v.status,
      at: v.createdAt,
    })),
  ]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 6);

  const statusTones: Record<string, "neutral" | "primary" | "success" | "warning" | "danger"> = {
    NEW: "primary",
    RESPONDED: "success",
    CONTACT_SHARED: "success",
    ACCEPTED: "success",
    REQUESTED: "warning",
    RESCHEDULED: "warning",
    COMPLETED: "neutral",
    CLOSED: "neutral",
    CANCELLED: "danger",
    SPAM: "danger",
  };

  const quickActions = [
    {
      href: "/dashboard/properties/new",
      icon: Plus,
      titleKey: "dashboard.newProperty",
      bodyKey: "dashboard.newPropertyBody",
    },
    {
      href: "/dashboard/requests/new",
      icon: ClipboardList,
      titleKey: "dashboard.newRequirement",
      bodyKey: "dashboard.newRequirementBody",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">
            <Tx k="dashboard.title" />
          </h2>
          <p className="mt-1 text-sm text-muted-foreground"><Tx k="dashboard.demoNote" /></p>
        </div>
        <ButtonLink href="/dashboard/properties/new" size="sm">
          <Plus className="h-4 w-4" aria-hidden />
          <Tx k="dashboard.newProperty" />
        </ButtonLink>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link key={s.href} href={s.href} className="group">
              <Card className="flex items-center gap-4 p-5 transition-shadow group-hover:shadow-md">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted-foreground">
                    <Tx k={s.label} />
                  </span>
                  <span className="block text-2xl font-bold leading-tight text-foreground">{s.value}</span>
                </span>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent activity */}
        <Card className="p-0 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h3 className="font-semibold text-foreground"><Tx k="dashboard.recentActivity" /></h3>
            <Link href="/dashboard/inquiries" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              <Tx k="common.viewAll" /> <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          {activity.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-muted-foreground">
              <Tx k="dashboard.empty" />
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {activity.map((item) => {
                const Icon = item.kind === "inquiry" ? MessageSquare : CalendarDays;
                return (
                  <li key={item.id} className="flex items-center gap-4 px-6 py-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-chip text-foreground">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">{item.title}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        <Tx k={item.detailKey} />
                        {"detailSuffix" in item ? item.detailSuffix : ""}
                      </p>
                    </div>
                    <Badge tone={statusTones[item.status] ?? "neutral"}>{item.status}</Badge>
                    <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">
                      {new Date(item.at).toLocaleDateString()}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        {/* Side column */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold text-foreground"><Tx k="dashboard.quickActions" /></h3>
            <ul className="mt-4 space-y-3">
              {quickActions.map((a) => {
                const Icon = a.icon;
                return (
                  <li key={a.href}>
                    <Link
                      href={a.href}
                      className="group flex items-start gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary/40 hover:bg-chip"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-1 text-sm font-semibold text-foreground">
                          <Tx k={a.titleKey} />
                          <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden />
                        </span>
                        <span className="mt-0.5 block text-xs text-muted-foreground"><Tx k={a.bodyKey} /></span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-foreground"><Tx k="dashboard.savedHomes" /></h3>
            <p className="mt-1 text-sm text-muted-foreground"><Tx k="dashboard.savedHomesBody" /></p>
            <ButtonLink href="/dashboard/saved" variant="outline" size="sm" className="mt-4">
              <Bookmark className="h-4 w-4" aria-hidden />
              <Tx k="dashboard.saved" />
            </ButtonLink>
          </Card>
        </div>
      </div>
    </div>
  );
}
