import { NextRequest, NextResponse } from "next/server";
import { buildDashboardSnapshot } from "@/lib/dashboard";
import { parseScope } from "@/lib/auth";
import { readDatabase } from "@/lib/dataStore";

export async function GET(request: NextRequest) {
  try {
    const scope = parseScope(request);
    const snapshot = await buildDashboardSnapshot();
    const db = await readDatabase();
    const audits = db.audits.slice(0, 20);
    return NextResponse.json({
      scope,
      snapshot,
      audits,
    });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}

