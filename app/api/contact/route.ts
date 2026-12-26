import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const messages: { id: string; name: string; email: string; message: string; createdAt: string }[] = [];

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(1),
});

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, "contact", 10, 60 * 60 * 1000);
  if (limited) return limited;

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid contact payload." } },
      { status: 400 },
    );
  }
  const record = {
    id: `msg-${Date.now()}`,
    ...parsed.data,
    createdAt: new Date().toISOString(),
  };
  messages.push(record);
  return NextResponse.json({ data: record }, { status: 201 });
}
