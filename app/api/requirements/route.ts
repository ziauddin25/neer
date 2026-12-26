import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { listRequirements } from "@/lib/services/requirements";
import { USER_REQUIREMENTS } from "@/lib/api/mock/listings";
import { getSessionUser } from "@/lib/auth/session";
import { rateLimit } from "@/lib/rate-limit";
import type { ListRequirementsQuery } from "@/lib/api/queries";
import type { HomeRequirement } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const num = (key: string) => {
    const raw = sp.get(key);
    if (raw == null || raw === "") return undefined;
    const n = Number(raw);
    return Number.isFinite(n) ? n : undefined;
  };

  const query: ListRequirementsQuery = {
    areaId: sp.get("areaId") ?? sp.get("area") ?? undefined,
    minBudget: num("minBudget"),
    maxBudget: num("maxBudget"),
    bedrooms: num("bedrooms"),
    q: sp.get("q") ?? undefined,
  };

  const requirements = await listRequirements(query);
  return NextResponse.json({ data: requirements, meta: { count: requirements.length, mode: "mock" } });
}

const schema = z.object({
  budgetMin: z.number().int().min(0),
  budgetMax: z.number().int().min(0),
  bedrooms: z.number().int().min(1).max(10),
  preferredAreaIds: z.array(z.enum(["mirpur-12", "pallabi", "uttara-sector-18"])).min(1),
  moveInDate: z.string().optional(),
  urgency: z.enum(["immediate", "within_1_month", "within_3_months", "flexible"]),
  description: z.string().min(5),
});

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Login required." } }, { status: 401 });
  }
  const limited = rateLimit(request, "requirements-create", 20, 60 * 60 * 1000);
  if (limited) return limited;

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid requirement payload.", issues: parsed.error.issues } },
      { status: 400 },
    );
  }
  const d = parsed.data;
  const requirement: HomeRequirement = {
    id: `req-user-${Date.now()}`,
    ownerId: user.id,
    budgetMin: d.budgetMin,
    budgetMax: d.budgetMax,
    bedrooms: d.bedrooms,
    preferredAreaIds: d.preferredAreaIds,
    moveInDate: d.moveInDate || undefined,
    urgency: d.urgency,
    description: d.description,
    postedByName: user.name,
    verificationStatus: "pending",
    isDemo: true,
    createdAt: new Date().toISOString(),
  };
  USER_REQUIREMENTS.push(requirement);
  return NextResponse.json({ data: requirement }, { status: 201 });
}
