import { NextRequest, NextResponse } from "next/server";
import { readDatabase } from "@/lib/dataStore";

export async function GET(request: NextRequest) {
  try {
    const db = await readDatabase();
    const project = request.nextUrl.searchParams.get("project");
    const items = db.locations.filter((loc) => {
      if (project && loc.project !== project) return false;
      return true;
    });
    return NextResponse.json({ items, count: items.length });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}

