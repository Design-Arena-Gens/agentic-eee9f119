import { NextRequest, NextResponse } from "next/server";
import { mutateDatabase, readDatabase } from "@/lib/dataStore";
import { parseScope } from "@/lib/auth";
import { randomUUID } from "crypto";
import { Medicine } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const scope = parseScope(request);
    const db = await readDatabase();
    return NextResponse.json({
      items: db.medicines,
      count: db.medicines.length,
      scope,
    });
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
    const payload = (await request.json()) as Omit<Medicine, "id">;
    const medicine: Medicine = {
      ...payload,
      id: randomUUID(),
    };
    await mutateDatabase((db) => ({
      ...db,
      medicines: [medicine, ...db.medicines],
      audits: [
        {
          id: randomUUID(),
          entity: "medicine",
          entityId: medicine.id,
          action: "create",
          summary: `Medicine ${medicine.name} added`,
          details: medicine,
          timestamp: new Date().toISOString(),
          actor: scope.userId,
          scope: scope.role,
        },
        ...db.audits,
      ],
    }));
    return NextResponse.json(medicine, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}

