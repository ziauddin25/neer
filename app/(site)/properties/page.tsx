import { Tx } from "@/components/providers";
import { PropertyBrowser } from "@/components/property-browser";
import { listListings } from "@/lib/services/listings";
import { AREAS } from "@/lib/api/mock/areas";
import type { ListListingsQuery, ListingSort } from "@/lib/api/queries";

export const dynamic = "force-dynamic";

const SORTS: ListingSort[] = ["newest", "price_asc", "price_desc"];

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

  const listings = await listListings(query);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold"><Tx k="properties.title" /></h1>
        <p className="mx-auto mt-2 max-w-2xl text-muted-foreground"><Tx k="properties.subtitle" /></p>
      </header>
      <PropertyBrowser listings={listings} areas={AREAS} query={query} />
    </main>
  );
}
