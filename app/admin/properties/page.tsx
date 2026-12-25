import { Tx } from "@/components/providers";
import { Badge, Card } from "@/components/ui";
import { ModerationActions } from "@/components/moderation-actions";
import { AvailabilityBadge } from "@/components/marketplace";
import { listListings } from "@/lib/services/listings";
import { formatBdt } from "@/lib/utils";

export const dynamic = "force-dynamic";

const MODERATION_TONES: Record<string, "neutral" | "primary" | "success" | "danger" | "warning"> = {
  DRAFT: "neutral",
  PENDING_REVIEW: "warning",
  NEEDS_CHANGES: "primary",
  REJECTED: "danger",
  PUBLISHED: "success",
  ARCHIVED: "neutral",
};

export default async function AdminPropertiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const statusFilter = typeof sp.status === "string" ? sp.status : "";
  const all = await listListings({ publishedOnly: false, sort: "newest" });
  const listings = statusFilter ? all.filter((l) => l.moderationStatus === statusFilter) : all;

  return (
    <div>
      <h1 className="text-2xl font-bold"><Tx k="admin.properties" /></h1>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        {["", "PENDING_REVIEW", "PUBLISHED", "NEEDS_CHANGES", "REJECTED", "ARCHIVED"].map((s) => (
          <a
            key={s}
            href={s ? `/admin/properties?status=${s}` : "/admin/properties"}
            className={`rounded-full px-4 py-1.5 font-semibold ${statusFilter === s ? "bg-primary text-primary-foreground" : "bg-chip"}`}
          >
            {s === "" ? "All" : s.replace("_", " ")}
          </a>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {listings.map((l) => (
          <Card key={l.id} className="p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{l.title}</p>
                  <Badge tone={MODERATION_TONES[l.moderationStatus ?? "DRAFT"]}>{l.moderationStatus ?? "DRAFT"}</Badge>
                  <AvailabilityBadge status={l.availabilityStatus} />
                  {l.isDemo ? <Badge tone="warning"><Tx k="properties.demoBadge" /></Badge> : null}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {l.areaName} · {l.locationDetail} · {formatBdt(l.priceMonthly)} · {l.bedrooms} bed · by {l.postedByName}
                </p>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{l.description}</p>
              </div>
              <ModerationActions
                listingId={l.id}
                moderationStatus={l.moderationStatus}
                availabilityStatus={l.availabilityStatus}
              />
            </div>
          </Card>
        ))}
        {listings.length === 0 ? <p className="text-muted-foreground">No listings in this state.</p> : null}
      </div>
    </div>
  );
}
