import { NextResponse } from "next/server";
import { verifyCredentials, toPublicUser } from "@/lib/auth/store";
import { setSessionCookie } from "@/lib/auth/session";
import { rateLimit } from "@/lib/rate-limit";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const limited = rateLimit(req, "auth-login", 10, 10 * 60 * 1000);
  if (limited) return limited;

  try {
    const body = await req.json();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    const user = verifyCredentials(email, password);
    if (!user) {
      return NextResponse.json({ error: "INVALID_CREDENTIALS" }, { status: 401 });
    }
    await setSessionCookie(user.id);
    return NextResponse.json({ data: toPublicUser(user) });
  } catch {
    return NextResponse.json({ error: "SERVER_ERROR" }, { status: 500 });
  }
}
