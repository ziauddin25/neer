import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getListing } from "@/lib/services/listings";
import { USER_LISTINGS } from "@/lib/api/mock/listings";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const listing = await getListing(id);
  if (!listing) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Listing not found." } }, { status: 404 });
  }
  return NextResponse.json({ data: listing });
}

const updateSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  locationDetail: z.string().min(1),
  priceMonthly: z.number().int().positive(),
  bedrooms: z.number().int().min(1).max(10),
  bathrooms: z.number().int().min(1).max(10),
  areaSqft: z.number().int().positive(),
  furnishing: z.enum(["unfurnished", "semi-furnished", "fully-furnished"]),
  availableFrom: z.string().min(1),
});

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const idx = USER_LISTINGS.findIndex((l) => l.id === id);
  if (idx === -1) {
    return NextResponse.json(
      { error: { code: "FORBIDDEN", message: "Only user-created listings can be edited in demo mode." } },
      { status: 403 },
    );
  }
  const body = await request.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid update payload." } },
      { status: 400 },
    );
  }
  USER_LISTINGS[idx] = { ...USER_LISTINGS[idx], ...parsed.data, createdAt: USER_LISTINGS[idx].createdAt };
  return NextResponse.json({ data: USER_LISTINGS[idx] });
}
