import {
  MOCK_INQUIRIES,
  MOCK_VISITS,
  USER_INQUIRIES,
  USER_VISITS,
  type DemoInquiry,
  type DemoVisit,
} from "@/lib/api/mock/interactions";
import { MOCK_LISTINGS, USER_LISTINGS } from "@/lib/api/mock/listings";
import type { PublicUser } from "@/lib/auth/store";

function ownedListingIds(user: PublicUser): Set<string> {
  return new Set(
    [...MOCK_LISTINGS, ...USER_LISTINGS]
      .filter((l) => l.ownerId === user.id)
      .map((l) => l.id),
  );
}

/**
 * Inquiries visible to a user: everything on listings they own (received)
 * plus everything they sent while logged in. Admins see everything.
 */
export function listInquiriesForUser(user: PublicUser): DemoInquiry[] {
  const all = [...MOCK_INQUIRIES, ...USER_INQUIRIES];
  if (user.role === "admin") return all;
  const owned = ownedListingIds(user);
  return all.filter(
    (i) => i.userId === user.id || (i.listingId != null && owned.has(i.listingId)),
  );
}

/** Same scoping for visit requests. */
export function listVisitsForUser(user: PublicUser): DemoVisit[] {
  const all = [...MOCK_VISITS, ...USER_VISITS];
  if (user.role === "admin") return all;
  const owned = ownedListingIds(user);
  return all.filter(
    (v) => v.userId === user.id || owned.has(v.listingId),
  );
}
