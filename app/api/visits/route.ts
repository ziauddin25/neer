import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { MOCK_VISITS, USER_VISITS, type DemoVisit } from "@/lib/api/mock/interactions";
import { MOCK_LISTINGS, USER_LISTINGS } from "@/lib/api/mock/listings";
import { getSessionUser } from "@/lib/auth/session";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Login required." } }, { status: 401 });
  }

  const all = [...MOCK_VISITS, ...USER_VISITS];
  if (user.role === "admin") {
    return NextResponse.json({ data: all });
  }

  const ownedListingIds = new Set(
    [...MOCK_LISTINGS, ...USER_LISTINGS].filter((l) => l.ownerId === user.id).map((l) => l.id),
  );
  const scoped = all.filter((v) => ownedListingIds.has(v.listingId));
  return NextResponse.json({ data: scoped });
}

const schema = z.object({
  listingId: z.string().min(1),
  name: z.string().min(1),
  phone: z.string().min(6),
  date: z.string().min(1),
  time: z.string().min(1),
});

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, "visits-create", 30, 60 * 60 * 1000);
  if (limited) return limited;

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid visit request." } },
      { status: 400 },
    );
  }
  const record: DemoVisit = {
    id: `vis-${Date.now()}`,
    ...parsed.data,
    status: "REQUESTED",
    isDemo: true,
    createdAt: new Date().toISOString(),
  };
  USER_VISITS.push(record);
  return NextResponse.json({ data: record }, { status: 201 });
}
