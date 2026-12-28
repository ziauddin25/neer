import { Tx } from "@/components/providers";
import { Pagination } from "@/components/ui";
import { PropertyBrowser } from "@/components/property-browser";
import { listListings } from "@/lib/services/listings";
import { AREAS } from "@/lib/api/mock/areas";
import type { ListListingsQuery, ListingSort } from "@/lib/api/queries";

export const dynamic = "force-dynamic";

const SORTS: ListingSort[] = ["newest", "price_asc", "price_desc"];
const PAGE_SIZE = 6;

export default async function PropertiesPage({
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

  const sortParam = str("sort");
  const query: ListListingsQuery = {
    q: str("q"),
    areaId: str("area"),
    minPrice: num("minPrice"),
    maxPrice: num("maxPrice"),
    bedrooms: num("bedrooms"),
    furnishing: str("furnishing"),
    propertyType: str("propertyType"),
    sort: SORTS.includes(sortParam as ListingSort) ? (sortParam as ListingSort) : "newest",
    publishedOnly: true,
  };

  const all = await listListings(query);
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const pageParam = num("page");
  const page = Math.min(Math.max(1, pageParam ?? 1), totalPages);
  const listings = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const pageParams: Record<string, string | undefined> = {
    q: query.q,
    area: query.areaId,
    minPrice: query.minPrice?.toString(),
    maxPrice: query.maxPrice?.toString(),
    bedrooms: query.bedrooms?.toString(),
    furnishing: query.furnishing,
    propertyType: query.propertyType,
    sort: query.sort,
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold"><Tx k="properties.title" /></h1>
        <p className="mx-auto mt-2 max-w-2xl text-muted-foreground"><Tx k="properties.subtitle" /></p>
      </header>
      <PropertyBrowser listings={listings} areas={AREAS} query={query} total={all.length} />
      <Pagination
        basePath="/properties"
        params={pageParams}
        page={page}
        totalPages={totalPages}
        prevLabel={<Tx k="common.previous" />}
        nextLabel={<Tx k="common.next" />}
      />
    </main>
  );
}
