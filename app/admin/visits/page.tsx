import { Tx } from "@/components/providers";
import { Badge, Card } from "@/components/ui";
import { MOCK_VISITS, USER_VISITS } from "@/lib/api/mock/interactions";
import { MOCK_LISTINGS } from "@/lib/api/mock/listings";

export const dynamic = "force-dynamic";

const TONES: Record<string, "neutral" | "primary" | "success" | "danger" | "warning"> = {
  REQUESTED: "primary",
  ACCEPTED: "success",
  RESCHEDULED: "warning",
  COMPLETED: "neutral",
  CANCELLED: "danger",
};

export default function AdminVisitsPage() {
  const visits = [...MOCK_VISITS, ...USER_VISITS];
  const titleFor = (id: string) => MOCK_LISTINGS.find((l) => l.id === id)?.title ?? id;

  return (
    <div>
      <h1 className="text-2xl font-bold"><Tx k="admin.visits" /></h1>
      <div className="mt-6 space-y-3">
        {visits.map((v) => (
          <Card key={v.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-semibold">{titleFor(v.listingId)}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {v.date} · {v.time} · {v.name}
              </p>
            </div>
            <Badge tone={TONES[v.status] ?? "neutral"}>{v.status}</Badge>
          </Card>
        ))}
        {visits.length === 0 ? <p className="text-muted-foreground">No visit requests.</p> : null}
      </div>
    </div>
  );
}
