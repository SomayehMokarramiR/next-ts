import { NextRequest, NextResponse } from "next/server";
import todos from "@/../data";

export async function GET(req: NextRequest) {
  return NextResponse.json({ data: todos });
}
