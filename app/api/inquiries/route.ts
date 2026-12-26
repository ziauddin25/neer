import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { MOCK_INQUIRIES, USER_INQUIRIES, type DemoInquiry } from "@/lib/api/mock/interactions";
import { MOCK_LISTINGS, USER_LISTINGS } from "@/lib/api/mock/listings";
import { getSessionUser } from "@/lib/auth/session";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Login required." } }, { status: 401 });
  }

  const all = [...MOCK_INQUIRIES, ...USER_INQUIRIES];
  if (user.role === "admin") {
    return NextResponse.json({ data: all });
  }

  // Regular users only see inquiries on listings they own.
  const ownedListingIds = new Set(
    [...MOCK_LISTINGS, ...USER_LISTINGS].filter((l) => l.ownerId === user.id).map((l) => l.id),
  );
  const scoped = all.filter((i) => i.listingId != null && ownedListingIds.has(i.listingId));
  return NextResponse.json({ data: scoped });
}

const schema = z.object({
  listingId: z.string().optional(),
  requirementId: z.string().optional(),
  name: z.string().min(1),
  phone: z.string().min(6),
  message: z.string().min(1),
});

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, "inquiries-create", 30, 60 * 60 * 1000);
  if (limited) return limited;

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid inquiry payload." } },
      { status: 400 },
    );
  }
  const record: DemoInquiry = {
    id: `inq-${Date.now()}`,
    ...parsed.data,
    status: "NEW",
    direction: "sent",
    isDemo: true,
    createdAt: new Date().toISOString(),
  };
  USER_INQUIRIES.push(record);
  return NextResponse.json({ data: record }, { status: 201 });
}
