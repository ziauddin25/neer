import { Tx } from "@/components/providers";
import { RequirementCard } from "@/components/marketplace";
import { RequestsFilters } from "@/components/requests-filters";
import { ButtonLink, EmptyState } from "@/components/ui";
import { listRequirements } from "@/lib/services/requirements";
import { AREAS } from "@/lib/api/mock/areas";
import type { ListRequirementsQuery } from "@/lib/api/queries";

export const dynamic = "force-dynamic";

export default async function RequestsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const str = (k: string) => {
    const v = sp[k];
    return typeof v === "string" && v !== "" ? v : undefined;
  };
  const num = (k: string) => {
    const v = str(k);
    if (v == null) return undefined;
    const n = Number(v);
    return Number.isFinite(n) ? n : undefined;
  };

  const bedrooms = num("bedrooms");
  const query: ListRequirementsQuery = {
    areaId: str("area"),
    minBudget: num("minBudget"),
    maxBudget: num("maxBudget"),
    bedrooms,
    q: str("q"),
  };

  const requirements = await listRequirements(query);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold"><Tx k="requests.title" /></h1>
          <p className="mt-2 text-muted-foreground"><Tx k="requests.subtitle" /></p>
        </div>
        <ButtonLink href="/dashboard/requests/new" variant="secondary">
          <Tx k="requests.postNew" />
        </ButtonLink>
      </header>

      <RequestsFilters areas={AREAS} query={query} />

      {requirements.length === 0 ? (
        <div className="mt-8">
          <EmptyState title={<Tx k="requests.empty" />} />
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {requirements.map((r) => (
            <RequirementCard key={r.id} requirement={r} areas={AREAS} />
          ))}
        </div>
      )}
    </main>
  );
}
