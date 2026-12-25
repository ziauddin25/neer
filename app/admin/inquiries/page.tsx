import { Tx } from "@/components/providers";
import { Badge, Card } from "@/components/ui";
import { MOCK_INQUIRIES, MOCK_VISITS, USER_INQUIRIES, USER_VISITS } from "@/lib/api/mock/interactions";
import { MOCK_LISTINGS } from "@/lib/api/mock/listings";

export const dynamic = "force-dynamic";

export default function AdminInquiriesPage() {
  const inquiries = [...MOCK_INQUIRIES, ...USER_INQUIRIES];
  const titleFor = (id?: string) => MOCK_LISTINGS.find((l) => l.id === id)?.title ?? id ?? "—";

  return (
    <div>
      <h1 className="text-2xl font-bold"><Tx k="admin.inquiries" /></h1>
      <p className="mt-1 text-sm text-muted-foreground">Oversight only — private contact details are masked.</p>
      <div className="mt-6 space-y-3">
        {inquiries.map((inq) => (
          <Card key={inq.id} className="p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{titleFor(inq.listingId)}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {inq.name} · {inq.createdAt.slice(0, 10)} · {inq.phone.replace(/\d/g, "•")}
                </p>
                <p className="mt-2 text-sm">{inq.message}</p>
              </div>
              <Badge tone="neutral">{inq.status}</Badge>
            </div>
          </Card>
        ))}
        {inquiries.length === 0 ? <p className="text-muted-foreground">No inquiries.</p> : null}
      </div>
    </div>
  );
}
