import Link from "next/link";
import { Tx } from "@/components/providers";
import { Card } from "@/components/ui";
import { listListings } from "@/lib/services/listings";
import { listRequirements } from "@/lib/services/requirements";
import { MOCK_INQUIRIES, MOCK_VISITS, USER_INQUIRIES, USER_VISITS } from "@/lib/api/mock/interactions";
import { MOCK_REPORTS } from "@/lib/api/mock/admin";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const allListings = await listListings({ publishedOnly: false });
  const pending = allListings.filter((l) => l.moderationStatus === "PENDING_REVIEW");
  const published = allListings.filter((l) => l.moderationStatus === "PUBLISHED");
  const pendingVerification = allListings.filter((l) => l.verificationStatus === "pending");
  const staleAvailability = allListings.filter(
    (l) => l.availabilityStatus === "PENDING_CONFIRMATION" || l.availabilityStatus === "UNAVAILABLE",
  );
  const inquiries = [...MOCK_INQUIRIES, ...USER_INQUIRIES];
  const visits = [...MOCK_VISITS, ...USER_VISITS];

  const stats = [
    { label: "Pending property reviews", value: pending.length, href: "/admin/properties" },
    { label: "Pending verifications", value: pendingVerification.length, href: "/admin/verifications" },
    { label: "Published listings", value: published.length, href: "/admin/properties" },
    { label: "Stale availability", value: staleAvailability.length, href: "/admin/properties" },
    { label: "Inquiries", value: inquiries.length, href: "/admin/inquiries" },
    { label: "Visit requests", value: visits.length, href: "/admin/visits" },
    { label: "Open reports", value: MOCK_REPORTS.filter((r) => r.status === "open").length, href: "/admin/reports" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold"><Tx k="admin.overview" /></h1>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}>
            <Card className="p-5 transition-shadow hover:shadow-md">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-1 text-3xl font-bold">{s.value}</p>
            </Card>
          </Link>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Demo admin — moderation actions update demo data and write audit log entries.
      </p>
    </div>
  );
}
