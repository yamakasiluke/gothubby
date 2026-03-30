import { NextResponse } from "next/server";
import { getOverview } from "@/lib/services/overview";

export async function GET() {
  return NextResponse.json(await getOverview());
}
