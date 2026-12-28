import Link from "next/link";
import { notFound } from "next/navigation";
import { Tx } from "@/components/providers";
import { DemoBadge } from "@/components/marketplace";
import { Badge, ButtonLink, Card } from "@/components/ui";
import { getRequirement } from "@/lib/services/requirements";
import { AREAS } from "@/lib/api/mock/areas";
import { formatBdt } from "@/lib/utils";

export const dynamic = "force-dynamic";

const URGENCY_LABELS: Record<string, string> = {
  immediate: "Immediate",
  within_1_month: "Within 1 month",
  within_3_months: "Within 3 months",
  flexible: "Flexible",
};

export default async function RequirementDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const req = await getRequirement(id);
  if (!req) notFound();

  const areaNames = req.preferredAreaIds
    .map((aid) => AREAS.find((a) => a.id === aid)?.name)
    .filter(Boolean)
    .join(", ");

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground"><Tx k="common.back" /></Link>
        {" / "}
        <Link href="/requests" className="hover:text-foreground"><Tx k="requests.title" /></Link>
      </nav>

      <Card className="p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-2">
          {req.isDemo ? <DemoBadge /> : null}
          <Badge tone="rose">{URGENCY_LABELS[req.urgency]}</Badge>
        </div>
        <h1 className="mt-4 text-2xl font-bold">
          {formatBdt(req.budgetMin)}–{formatBdt(req.budgetMax)}
          <span className="text-base font-normal text-muted-foreground"><Tx k="requests.perMonth" /></span>
        </h1>
        <p className="mt-1 font-medium">{areaNames}</p>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground"><Tx k="requests.budget" /></dt>
            <dd className="font-semibold">{formatBdt(req.budgetMin)} – {formatBdt(req.budgetMax)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground"><Tx k="requests.bedrooms" /></dt>
            <dd className="font-semibold">{req.bedrooms}</dd>
          </div>
          {req.moveInDate ? (
            <div>
              <dt className="text-sm text-muted-foreground"><Tx k="requests.moveIn" /></dt>
              <dd className="font-semibold">{req.moveInDate}</dd>
            </div>
          ) : null}
          <div>
            <dt className="text-sm text-muted-foreground"><Tx k="property.details.posted" /></dt>
            <dd className="font-semibold">{req.createdAt.slice(0, 10)}</dd>
          </div>
        </dl>

        <p className="mt-6 leading-relaxed text-foreground/90">{req.description}</p>

        <div className="mt-8 rounded-xl border border-border bg-surface p-4 text-sm text-muted-foreground">
          <Tx k="property.details.contactPrivacy" />
        </div>

        <div className="mt-6">
          <ButtonLink href={`/login?next=/requests/${req.id}`} size="lg" className="w-full sm:w-auto">
            <Tx k="requests.respond" />
          </ButtonLink>
        </div>
      </Card>
    </main>
  );
}
