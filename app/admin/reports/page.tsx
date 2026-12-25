import { Tx } from "@/components/providers";
import { Badge, Card } from "@/components/ui";
import { MOCK_REPORTS } from "@/lib/api/mock/admin";
import { MOCK_LISTINGS } from "@/lib/api/mock/listings";

export const dynamic = "force-dynamic";

export default function AdminReportsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold"><Tx k="admin.reports" /></h1>
      <div className="mt-6 space-y-3">
        {MOCK_REPORTS.map((r) => (
          <Card key={r.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-semibold">
                {r.targetType}: {MOCK_LISTINGS.find((l) => l.id === r.targetId)?.title ?? r.targetId}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {r.reason} · {r.createdAt.slice(0, 10)}
              </p>
            </div>
            <Badge tone={r.status === "open" ? "danger" : r.status === "resolved" ? "success" : "warning"}>
              {r.status}
            </Badge>
          </Card>
        ))}
        {MOCK_REPORTS.length === 0 ? <p className="text-muted-foreground">No reports.</p> : null}
      </div>
    </div>
  );
}
