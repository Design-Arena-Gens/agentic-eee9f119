import { NextRequest, NextResponse } from "next/server";
import { receiveStock } from "@/lib/inventory";
import { parseScope } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const scope = parseScope(request);
    const payload = await request.json();
    const result = await receiveStock({
      ...payload,
      createdBy: scope.userId,
      scope,
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    );
  }
}

