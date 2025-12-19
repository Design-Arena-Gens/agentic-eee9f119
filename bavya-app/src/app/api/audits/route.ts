import { NextRequest, NextResponse } from "next/server";
import { readDatabase } from "@/lib/dataStore";

export async function GET(request: NextRequest) {
  try {
    const db = await readDatabase();
    const limit = Number(request.nextUrl.searchParams.get("limit") ?? "50");
    return NextResponse.json({
      items: db.audits.slice(0, limit),
      count: db.audits.length,
    });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}

