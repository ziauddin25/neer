import { MOCK_REQUIREMENTS, USER_REQUIREMENTS } from "@/lib/api/mock/listings";
import type { ListRequirementsQuery } from "@/lib/api/queries";
import type { HomeRequirement } from "@/lib/types";

/**
 * Service layer for home requirements (tenant posts).
 * Same mock/real swap contract as the listings service.
 */
export async function listRequirements(query: ListRequirementsQuery = {}): Promise<HomeRequirement[]> {
  return [...MOCK_REQUIREMENTS, ...USER_REQUIREMENTS].filter((r) => {
    if (query.areaId && !r.preferredAreaIds.includes(query.areaId as HomeRequirement["preferredAreaIds"][number])) {
      return false;
    }
    if (query.minBudget != null && r.budgetMax < query.minBudget) return false;
    if (query.maxBudget != null && r.budgetMin > query.maxBudget) return false;
    if (query.bedrooms != null && r.bedrooms !== query.bedrooms) return false;
    if (query.q) {
      const haystack = `${r.description}`.toLowerCase();
      if (!haystack.includes(query.q.toLowerCase())) return false;
    }
    return true;
  }).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getRequirement(id: string): Promise<HomeRequirement | null> {
  return [...MOCK_REQUIREMENTS, ...USER_REQUIREMENTS].find((r) => r.id === id) ?? null;
}
