import { NextResponse } from "next/server";
import { createUser, toPublicUser } from "@/lib/auth/store";
import { setSessionCookie } from "@/lib/auth/session";
import { rateLimit } from "@/lib/rate-limit";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const limited = rateLimit(req, "auth-register", 10, 60 * 60 * 1000);
  if (limited) return limited;

  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (!email || !email.includes("@") || password.length < 6) {
      return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
    }

    const user = createUser({ name, email, password });
    await setSessionCookie(user.id);
    return NextResponse.json({ data: toPublicUser(user) }, { status: 201 });
  } catch (e) {
    if (e instanceof Error && e.message === "EMAIL_TAKEN") {
      return NextResponse.json({ error: "EMAIL_TAKEN" }, { status: 409 });
    }
    return NextResponse.json({ error: "SERVER_ERROR" }, { status: 500 });
  }
}
