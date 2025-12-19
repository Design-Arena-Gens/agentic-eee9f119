import { NextRequest, NextResponse } from "next/server";
import { mutateDatabase } from "@/lib/dataStore";
import { parseScope, assertRole } from "@/lib/auth";
import { randomUUID } from "crypto";

export async function POST(request: NextRequest) {
  try {
    const scope = parseScope(request);
    assertRole(scope, "warehouse-staff", "transfer stock");
    const payload = await request.json();
    const now = new Date().toISOString();
    const result = await mutateDatabase((db) => {
      const batch = db.batches.find((b) => b.id === payload.batchId);
      if (!batch) {
        throw new Error("Batch not found");
      }
      if (batch.qtyAvailable < payload.qty) {
        throw new Error("Insufficient batch quantity");
      }
      const updatedBatch = {
        ...batch,
        qtyAvailable: batch.qtyAvailable - payload.qty,
        warehouseId: payload.toWarehouseId ?? batch.warehouseId,
        roomId: payload.toRoomId ?? batch.roomId,
        shelfId: payload.toShelfId ?? batch.shelfId,
        binId: payload.toBinId ?? batch.binId,
      };
      return {
        ...db,
        batches: db.batches.map((b) => (b.id === batch.id ? updatedBatch : b)),
        stockMovements: [
          {
            id: randomUUID(),
            batchId: batch.id,
            medicineId: batch.medicineId,
            fromLocationId: payload.fromLocationId,
            toLocationId:
              payload.toBinId ?? payload.toShelfId ?? payload.toRoomId ?? payload.toWarehouseId,
            qty: payload.qty,
            movementType: "transfer" as const,
            priority: payload.priority ?? "normal",
            createdAt: now,
            createdBy: scope.userId,
            notes: payload.notes,
          },
          ...db.stockMovements,
        ],
        audits: [
          {
            id: randomUUID(),
            entity: "movement" as const,
            entityId: batch.id,
            action: "create" as const,
            summary: `Batch ${batch.batchNumber} transferred`,
            details: payload,
            timestamp: now,
            actor: scope.userId,
            scope: scope.role,
          },
          ...db.audits,
        ],
      };
    });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    );
  }
}

