import { AREAS } from "@/lib/api/mock/areas";
import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ data: AREAS });
}
