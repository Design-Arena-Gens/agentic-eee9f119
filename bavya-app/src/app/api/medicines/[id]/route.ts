import { NextRequest, NextResponse } from "next/server";
import { mutateDatabase, readDatabase } from "@/lib/dataStore";
import { randomUUID } from "crypto";

type ParamsContext = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, context: ParamsContext) {
  try {
    const { id } = await context.params;
    const db = await readDatabase();
    const medicine = db.medicines.find((med) => med.id === id);
    if (!medicine) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    const batches = db.batches.filter(
      (batch) => batch.medicineId === id
    );
    return NextResponse.json({ medicine, batches });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, context: ParamsContext) {
  try {
    const { id } = await context.params;
    const payload = await request.json();
    const db = await readDatabase();
    const exists = db.medicines.some((med) => med.id === id);
    if (!exists) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    await mutateDatabase((prev) => ({
      ...prev,
      medicines: prev.medicines.map((med) =>
        med.id === id ? { ...med, ...payload } : med
      ),
      audits: [
        {
          id: randomUUID(),
          entity: "medicine",
          entityId: id,
          action: "update",
          summary: `Medicine ${id} updated`,
          details: payload,
          timestamp: new Date().toISOString(),
          actor: "system",
          scope: "state-project-manager",
        },
        ...prev.audits,
      ],
    }));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}
