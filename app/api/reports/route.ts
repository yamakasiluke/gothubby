import { NextRequest, NextResponse } from "next/server";
import { submitReport } from "@/lib/services/reports";
import { reportSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  const payload = await request.json();
  const report = await submitReport(reportSchema.parse(payload));
  return NextResponse.json({ report }, { status: 201 });
}
