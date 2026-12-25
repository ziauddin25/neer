import { Tx } from "@/components/providers";
import { Badge, ButtonLink, Card, EmptyState } from "@/components/ui";
import { USER_REQUIREMENTS } from "@/lib/api/mock/listings";
import { AREAS } from "@/lib/api/mock/areas";
import { formatBdt } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default function MyRequirementsPage() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold"><Tx k="dashboard.myRequirements" /></h1>
        <ButtonLink href="/dashboard/requests/new" size="sm"><Tx k="dashboard.newRequirement" /></ButtonLink>
      </div>

      {USER_REQUIREMENTS.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={<Tx k="dashboard.empty" />}
            action={<ButtonLink href="/dashboard/requests/new"><Tx k="dashboard.newRequirement" /></ButtonLink>}
          />
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {USER_REQUIREMENTS.map((r) => {
            const areaNames = r.preferredAreaIds.map((id) => AREAS.find((a) => a.id === id)?.name).filter(Boolean).join(", ");
            return (
              <Card key={r.id} className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">
                      {formatBdt(r.budgetMin)}–{formatBdt(r.budgetMax)}<Tx k="requests.perMonth" />
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{areaNames} · {r.bedrooms} bed</p>
                    <p className="mt-2 text-sm">{r.description}</p>
                  </div>
                  <Badge tone="primary">Active</Badge>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
