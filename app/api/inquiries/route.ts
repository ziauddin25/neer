import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { USER_INQUIRIES, type DemoInquiry } from "@/lib/api/mock/interactions";
import { getSessionUser } from "@/lib/auth/session";
import { rateLimit } from "@/lib/rate-limit";
import { listInquiriesForUser } from "@/lib/services/interactions";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Login required." } }, { status: 401 });
  }
  return NextResponse.json({ data: listInquiriesForUser(user) });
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
  const user = await getSessionUser();
  const record: DemoInquiry = {
    id: `inq-${Date.now()}`,
    ...parsed.data,
    status: "NEW",
    direction: "sent",
    userId: user?.id,
    isDemo: true,
    createdAt: new Date().toISOString(),
  };
  USER_INQUIRIES.push(record);
  return NextResponse.json({ data: record }, { status: 201 });
}
