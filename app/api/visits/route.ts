import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { MOCK_VISITS, USER_VISITS, type DemoVisit } from "@/lib/api/mock/interactions";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ data: [...MOCK_VISITS, ...USER_VISITS] });
}

const schema = z.object({
  listingId: z.string().min(1),
  name: z.string().min(1),
  phone: z.string().min(6),
  date: z.string().min(1),
  time: z.string().min(1),
});

export async function POST(request: NextRequest) {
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
