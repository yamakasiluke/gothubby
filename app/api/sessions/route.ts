import { NextRequest, NextResponse } from "next/server";
import { createSession } from "@/lib/services/sessions";
import { createSessionSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  const payload = await request.json();
  const input = createSessionSchema.parse(payload);
  const session = await createSession(input);
  return NextResponse.json({ session }, { status: 201 });
}
