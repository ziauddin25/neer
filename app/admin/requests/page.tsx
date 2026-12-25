import { Tx } from "@/components/providers";
import { Badge, Card } from "@/components/ui";
import { listRequirements } from "@/lib/services/requirements";
import { AREAS } from "@/lib/api/mock/areas";
import { formatBdt } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminRequestsPage() {
  const requirements = await listRequirements({});

  return (
    <div>
      <h1 className="text-2xl font-bold"><Tx k="admin.requests" /></h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Requirement posts are moderated for abuse/spam. Contact details are never exposed here.
      </p>
      <div className="mt-6 space-y-3">
        {requirements.map((r) => {
          const areaNames = r.preferredAreaIds.map((id) => AREAS.find((a) => a.id === id)?.name).filter(Boolean).join(", ");
          return (
            <Card key={r.id} className="p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">
                    {formatBdt(r.budgetMin)}–{formatBdt(r.budgetMax)}<Tx k="requests.perMonth" />
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {areaNames} · {r.bedrooms} bed · by {r.postedByName} · {r.createdAt.slice(0, 10)}
                  </p>
                  <p className="mt-2 text-sm">{r.description}</p>
                </div>
                <Badge tone={r.verificationStatus === "verified" ? "success" : "warning"}>
                  {r.verificationStatus}
                </Badge>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
