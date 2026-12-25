import { Tx } from "@/components/providers";
import { Badge, Card } from "@/components/ui";
import { listListings } from "@/lib/services/listings";

export const dynamic = "force-dynamic";

const CHECKS = [
  { key: "identity", label: "Owner identity" },
  { key: "authorization", label: "Rental authorization" },
  { key: "property", label: "Property evidence" },
  { key: "availability", label: "Availability confirmation" },
] as const;

export default async function AdminVerificationsPage() {
  const listings = await listListings({ publishedOnly: false });

  return (
    <div>
      <h1 className="text-2xl font-bold"><Tx k="admin.verifications" /></h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Four separate checks — a verified identity alone never marks a property fully verified.
      </p>
      <div className="mt-6 space-y-3">
        {listings.map((l) => (
          <Card key={l.id} className="p-4">
            <p className="font-semibold">{l.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{l.areaName} · by {l.postedByName}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {CHECKS.map((c) => {
                // Demo derivation: identity from verificationStatus; availability from lastConfirmedAt.
                const done =
                  c.key === "identity"
                    ? l.verificationStatus === "verified"
                    : c.key === "availability"
                      ? Boolean(l.lastConfirmedAt)
                      : l.verificationStatus === "verified" && l.moderationStatus === "PUBLISHED";
                return (
                  <Badge key={c.key} tone={done ? "success" : "warning"}>
                    {done ? "✓" : "○"} {c.label}
                  </Badge>
                );
              })}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
