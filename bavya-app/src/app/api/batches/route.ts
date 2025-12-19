import { NextRequest, NextResponse } from "next/server";
import { readDatabase } from "@/lib/dataStore";

export async function GET(request: NextRequest) {
  try {
    const db = await readDatabase();
    const medicineId = request.nextUrl.searchParams.get("medicineId");
    const project = request.nextUrl.searchParams.get("project");
    const items = db.batches.filter((batch) => {
      if (medicineId && batch.medicineId !== medicineId) return false;
      if (project) {
        const warehouse = db.locations.find(
          (loc) => loc.id === batch.warehouseId
        );
        if (warehouse?.project !== project) return false;
      }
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

