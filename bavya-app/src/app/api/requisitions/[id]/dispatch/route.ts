import { NextRequest, NextResponse } from "next/server";
import { confirmDispatch } from "@/lib/inventory";
import { parseScope } from "@/lib/auth";

type ParamsContext = { params: Promise<{ id: string }> };

export async function POST(request: NextRequest, context: ParamsContext) {
  try {
    const scope = parseScope(request);
    const { id } = await context.params;
    const result = await confirmDispatch({
      requisitionId: id,
      scope,
      actor: scope.userId,
    });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    );
  }
}
