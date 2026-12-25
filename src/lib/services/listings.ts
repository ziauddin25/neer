import { getArea, isAreaId } from "@/lib/api/mock/areas";
import { MOCK_LISTINGS, USER_LISTINGS } from "@/lib/api/mock/listings";
import type { ListListingsQuery } from "@/lib/api/queries";
import type { PropertyListing } from "@/lib/types";

/**
 * Service layer for property listings.
 *
 * MOCK MODE: returns seed data from `src/lib/api/mock/`.
 * REAL MODE (later): swap the body to call the backend at API_BASE_URL.
 * The API routes and UI do not change between modes.
 */
export async function listListings(query: ListListingsQuery = {}): Promise<PropertyListing[]> {
  let results = filterListings([...MOCK_LISTINGS, ...USER_LISTINGS], query);
  results = sortListings(results, query.sort ?? "newest");
  return results;
}

export async function getListing(id: string): Promise<PropertyListing | null> {
  return [...MOCK_LISTINGS, ...USER_LISTINGS].find((l) => l.id === id) ?? null;
}

function filterListings(
  listings: PropertyListing[],
  query: ListListingsQuery,
): PropertyListing[] {
  return listings.filter((l) => {
    if (query.publishedOnly !== false && (l.moderationStatus ?? "PUBLISHED") !== "PUBLISHED") return false;
    if (query.areaId && isAreaId(query.areaId) && l.areaId !== query.areaId) return false;
    if (query.minPrice != null && l.priceMonthly < query.minPrice) return false;
    if (query.maxPrice != null && l.priceMonthly > query.maxPrice) return false;
    if (query.bedrooms != null && l.bedrooms !== query.bedrooms) return false;
    if (query.furnishing && l.furnishing !== query.furnishing) return false;
    if (query.propertyType && l.propertyType !== query.propertyType) return false;
    if (query.rentalCategory && l.rentalCategory !== query.rentalCategory) return false;
    if (query.verifiedOnly && l.verificationStatus !== "verified") return false;
    if (query.q) {
      const haystack = `${l.title} ${l.description} ${l.areaName} ${l.locationDetail} ${getArea(l.areaId)?.name ?? ""}`.toLowerCase();
      if (!haystack.includes(query.q.toLowerCase())) return false;
    }
    return true;
  });
}

function sortListings(listings: PropertyListing[], sort: NonNullable<ListListingsQuery["sort"]>): PropertyListing[] {
  const copy = [...listings];
  switch (sort) {
    case "price_asc":
      return copy.sort((a, b) => a.priceMonthly - b.priceMonthly);
    case "price_desc":
      return copy.sort((a, b) => b.priceMonthly - a.priceMonthly);
    case "newest":
    default:
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
}
