import { NextRequest, NextResponse } from "next/server";
import { listAssets, registerAsset } from "@/lib/assets";
import { parseScope } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const scope = parseScope(request);
    const items = await listAssets(scope);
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
    const item = await registerAsset(scope, payload);
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    );
  }
}

