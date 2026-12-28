import { Tx } from "@/components/providers";
import { RequirementCard } from "@/components/marketplace";
import { ButtonLink, EmptyState } from "@/components/ui";
import { listRequirements } from "@/lib/services/requirements";
import { AREAS } from "@/lib/api/mock/areas";

export const dynamic = "force-dynamic";

const inputClass = "rounded-xl border border-border bg-surface px-4 py-2.5 text-[15px]";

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

  const requirements = await listRequirements({
    areaId: str("area"),
    minBudget: num("minBudget"),
    maxBudget: num("maxBudget"),
    bedrooms: num("bedrooms"),
    q: str("q"),
  });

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

      <form action="/requests" method="get" className="grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-5">
        <input name="q" type="search" placeholder="Search" className={inputClass} />
        <select name="area" className={inputClass} defaultValue="">
          <option value="">Area — Any</option>
          {AREAS.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
        <input name="minBudget" type="number" min={0} placeholder="৳ Min budget" className={inputClass} />
        <input name="maxBudget" type="number" min={0} placeholder="৳ Max budget" className={inputClass} />
        <select name="bedrooms" className={inputClass} defaultValue="">
          <option value="">Bedrooms — Any</option>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
        <div className="sm:col-span-2 lg:col-span-5">
          <button type="submit" className="rounded-full bg-primary px-6 py-2.5 text-[15px] font-semibold text-primary-foreground hover:bg-primary-hover">
            <Tx k="properties.filters.apply" />
          </button>
        </div>
      </form>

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

