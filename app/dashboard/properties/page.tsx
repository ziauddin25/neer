import Link from "next/link";
import { Tx } from "@/components/providers";
import { Badge, ButtonLink, Card, EmptyState } from "@/components/ui";
import { AvailabilityBadge } from "@/components/marketplace";
import { USER_LISTINGS } from "@/lib/api/mock/listings";
import { formatBdt } from "@/lib/utils";

export const dynamic = "force-dynamic";

const MODERATION_LABELS: Record<string, string> = {
  DRAFT: "Draft",
  PENDING_REVIEW: "Pending review",
  NEEDS_CHANGES: "Needs changes",
  REJECTED: "Rejected",
  PUBLISHED: "Published",
  ARCHIVED: "Archived",
};

export default function MyPropertiesPage() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold"><Tx k="dashboard.myProperties" /></h1>
        <ButtonLink href="/dashboard/properties/new" size="sm"><Tx k="dashboard.newProperty" /></ButtonLink>
      </div>

      {USER_LISTINGS.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={<Tx k="dashboard.empty" />}
            action={<ButtonLink href="/dashboard/properties/new"><Tx k="dashboard.newProperty" /></ButtonLink>}
          />
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {USER_LISTINGS.map((l) => (
            <Card key={l.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-semibold">{l.title}</p>
                <p className="text-sm text-muted-foreground">
                  {l.areaName} · {formatBdt(l.priceMonthly)}
                  <Tx k="properties.perMonth" />
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge tone="primary">{MODERATION_LABELS[l.moderationStatus ?? "DRAFT"]}</Badge>
                  <AvailabilityBadge status={l.availabilityStatus} />
                  {l.isDemo ? <Badge tone="warning"><Tx k="properties.demoBadge" /></Badge> : null}
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/dashboard/properties/${l.id}/edit`} className="rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-chip">
                  Edit
                </Link>
                <Link href={`/properties/${l.id}`} className="rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-chip">
                  View
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
