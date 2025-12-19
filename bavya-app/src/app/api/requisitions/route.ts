import { NextRequest, NextResponse } from "next/server";
import { createRequisition, listRequisitions } from "@/lib/requisition";
import { parseScope } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const scope = parseScope(request);
    const items = await listRequisitions(scope);
    return NextResponse.json({ items, count: items.length });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const scope = parseScope(request);
    const payload = await request.json();
    const result = await createRequisition(scope, payload);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    );
  }
}

