import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { updateUser } from "@/lib/auth/store";

export async function PATCH(req: Request) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });

  const body = await req.json();
  const name = String(body.name ?? "").trim();
  if (!name) return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });

  const updated = updateUser(session.id, { name });
  return NextResponse.json({ data: updated });
}
