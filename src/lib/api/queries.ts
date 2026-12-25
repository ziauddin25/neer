export type ListingSort = "newest" | "price_asc" | "price_desc";

export interface ListListingsQuery {
  areaId?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  furnishing?: string;
  propertyType?: string;
  rentalCategory?: string;
  verifiedOnly?: boolean;
  /** When true, only PUBLISHED listings are returned (public marketplace). */
  publishedOnly?: boolean;
  sort?: ListingSort;
  q?: string;
}

export interface ListRequirementsQuery {
  areaId?: string;
  minBudget?: number;
  maxBudget?: number;
  bedrooms?: number;
  q?: string;
}
