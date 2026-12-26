import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { MOCK_LISTINGS, USER_LISTINGS } from "@/lib/api/mock/listings";
import { recordAudit } from "@/lib/api/mock/admin";
import { getSessionUser } from "@/lib/auth/session";
import type { AvailabilityStatus, ModerationStatus } from "@/lib/types";

export const dynamic = "force-dynamic";

const schema = z.object({
  targetType: z.enum(["listing", "requirement"]),
  id: z.string().min(1),
  action: z.enum(["approve", "reject", "request_changes", "unpublish", "confirm_availability"]),
  note: z.string().optional(),
});

const MODERATION_BY_ACTION: Record<string, ModerationStatus> = {
  approve: "PUBLISHED",
  reject: "REJECTED",
  request_changes: "NEEDS_CHANGES",
  unpublish: "ARCHIVED",
};

const AVAILABILITY_BY_ACTION: Record<string, AvailabilityStatus> = {
  confirm_availability: "AVAILABLE",
};

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Login required." } }, { status: 401 });
  }
  if (user.role !== "admin") {
    return NextResponse.json({ error: { code: "FORBIDDEN", message: "Admin only." } }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid moderation payload." } }, { status: 400 });
  }
  const { targetType, id, action, note } = parsed.data;

  if (targetType === "requirement") {
    return NextResponse.json({ error: { code: "NOT_IMPLEMENTED", message: "Requirement moderation not available in demo." } }, { status: 501 });
  }

  const listing = [...MOCK_LISTINGS, ...USER_LISTINGS].find((l) => l.id === id);
  if (!listing) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Listing not found." } }, { status: 404 });
  }

  if (action === "reject" || action === "request_changes") {
    if (!note || note.trim().length < 3) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "A reason is required for reject/request-changes." } },
        { status: 400 },
      );
    }
  }

  if (MODERATION_BY_ACTION[action]) listing.moderationStatus = MODERATION_BY_ACTION[action];
  if (AVAILABILITY_BY_ACTION[action]) {
    listing.availabilityStatus = AVAILABILITY_BY_ACTION[action];
    listing.lastConfirmedAt = new Date().toISOString();
  }

  recordAudit({
    actor: "Demo Admin",
    action: `listing.${action}`,
    targetType: "listing",
    targetId: id,
    note,
  });

  return NextResponse.json({ data: listing });
}
