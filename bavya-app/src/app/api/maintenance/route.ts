import { NextRequest, NextResponse } from "next/server";
import { scheduleMaintenance } from "@/lib/assets";
import { parseScope } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const scope = parseScope(request);
    const payload = await request.json();
    const result = await scheduleMaintenance(scope, payload);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    );
  }
}

