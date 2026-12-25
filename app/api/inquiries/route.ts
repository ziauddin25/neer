import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { MOCK_INQUIRIES, USER_INQUIRIES, type DemoInquiry } from "@/lib/api/mock/interactions";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ data: [...MOCK_INQUIRIES, ...USER_INQUIRIES] });
}

const schema = z.object({
  listingId: z.string().optional(),
  requirementId: z.string().optional(),
  name: z.string().min(1),
  phone: z.string().min(6),
  message: z.string().min(1),
});

export async function POST(request: NextRequest) {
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
