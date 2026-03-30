import { NextResponse } from "next/server";
import { listHosts } from "@/lib/services/hosts";

export async function GET() {
  return NextResponse.json({ hosts: await listHosts() });
}
