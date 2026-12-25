import type { HomeRequirement, PropertyListing } from "@/lib/types";
import type { ListListingsQuery, ListRequirementsQuery } from "@/lib/api/queries";

/**
 * Browser-side API client. Always calls same-origin `/api/*` routes.
 * When the backend goes live, the route handlers proxy to it — this
 * client and all UI code stay unchanged.
 */

async function get<T>(path: string): Promise<T> {
  const res = await fetch(path, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`API request failed: ${res.status} ${path}`);
  }
  return res.json() as Promise<T>;
}

function toQueryString(params: object): string {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") sp.set(key, String(value));
  }
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
}

interface ListResponse<T> {
  data: T[];
  meta?: { count: number; mode: string };
}

export async function fetchListings(query: ListListingsQuery = {}): Promise<ListResponse<PropertyListing>> {
  return get(`/api/listings${toQueryString(query)}`);
}

export async function fetchListing(id: string): Promise<{ data: PropertyListing }> {
  return get(`/api/listings/${encodeURIComponent(id)}`);
}

export async function fetchRequirements(query: ListRequirementsQuery = {}): Promise<ListResponse<HomeRequirement>> {
  return get(`/api/requirements${toQueryString(query)}`);
}

export async function fetchAreas(): Promise<{ data: { id: string; name: string; city: string }[] }> {
  return get("/api/areas");
}
