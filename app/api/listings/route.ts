import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { listListings } from "@/lib/services/listings";
import { USER_LISTINGS } from "@/lib/api/mock/listings";
import { getSessionUser } from "@/lib/auth/session";
import { rateLimit } from "@/lib/rate-limit";
import type { ListListingsQuery, ListingSort } from "@/lib/api/queries";
import type { PropertyListing } from "@/lib/types";

export const dynamic = "force-dynamic";

const SORTS: ListingSort[] = ["newest", "price_asc", "price_desc"];

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const num = (key: string) => {
    const raw = sp.get(key);
    if (raw == null || raw === "") return undefined;
    const n = Number(raw);
    return Number.isFinite(n) ? n : undefined;
  };
  const sortParam = sp.get("sort");

  const query: ListListingsQuery = {
    areaId: sp.get("areaId") ?? sp.get("area") ?? undefined,
    minPrice: num("minPrice"),
    maxPrice: num("maxPrice"),
    bedrooms: num("bedrooms"),
    furnishing: sp.get("furnishing") ?? undefined,
    propertyType: sp.get("propertyType") ?? undefined,
    rentalCategory: sp.get("rentalCategory") ?? undefined,
    verifiedOnly: sp.get("verifiedOnly") === "true" ? true : undefined,
    sort: SORTS.includes(sortParam as ListingSort) ? (sortParam as ListingSort) : undefined,
    q: sp.get("q") ?? undefined,
    // Public API only exposes published listings. Admin uses the service directly.
    publishedOnly: true,
  };

  const listings = await listListings(query);
  return NextResponse.json({ data: listings, meta: { count: listings.length, mode: "mock" } });
}

const createSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  areaId: z.enum(["mirpur-12", "pallabi", "uttara-sector-18"]),
  locationDetail: z.string().min(1),
  priceMonthly: z.number().int().positive(),
  bedrooms: z.number().int().min(1).max(10),
  bathrooms: z.number().int().min(1).max(10),
  areaSqft: z.number().int().positive(),
  furnishing: z.enum(["unfurnished", "semi-furnished", "fully-furnished"]),
  propertyType: z.enum(["apartment", "family_house", "single_room", "office", "sublet"]).optional(),
  rentalCategory: z.enum(["family", "bachelor", "sublet", "office"]).optional(),
  availableFrom: z.string().min(1),
});

const AREA_NAMES: Record<string, string> = {
  "mirpur-12": "Mirpur-12",
  pallabi: "Pallabi",
  "uttara-sector-18": "Uttara Sector 18",
};

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, "listings-create", 20, 60 * 60 * 1000);
  if (limited) return limited;

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Login required." } }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid listing payload.", issues: parsed.error.issues } },
      { status: 400 },
    );
  }
  const d = parsed.data;
  const listing: PropertyListing = {
    id: `lst-user-${Date.now()}`,
    ownerId: user.id,
    title: d.title,
    description: d.description,
    areaId: d.areaId,
    areaName: AREA_NAMES[d.areaId],
    locationDetail: d.locationDetail,
    priceMonthly: d.priceMonthly,
    bedrooms: d.bedrooms,
    bathrooms: d.bathrooms,
    areaSqft: d.areaSqft,
    furnishing: d.furnishing,
    propertyType: d.propertyType,
    rentalCategory: d.rentalCategory,
    amenities: [],
    utilitiesIncluded: [],
    availableFrom: d.availableFrom,
    postedByName: user.name,
    verificationStatus: "pending",
    moderationStatus: "PENDING_REVIEW",
    availabilityStatus: "PENDING_CONFIRMATION",
    isDemo: true,
    images: [],
    createdAt: new Date().toISOString(),
  };
  USER_LISTINGS.push(listing);
  return NextResponse.json({ data: listing }, { status: 201 });
}
