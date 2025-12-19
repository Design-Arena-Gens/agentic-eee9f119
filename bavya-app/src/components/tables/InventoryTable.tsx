import { Batch, Medicine } from "@/lib/types";
import { differenceInDays, format } from "date-fns";
import { buildLocationChain } from "@/lib/location";
import { readDatabase } from "@/lib/dataStore";

interface InventoryRow {
  medicine: Medicine;
  batch: Batch;
  locationPath: string;
  daysToExpiry: number;
}

export async function InventoryTable() {
  const db = await readDatabase();
  const now = new Date();
  const rows: InventoryRow[] = db.batches.map((batch) => {
    const medicine = db.medicines.find((med) => med.id === batch.medicineId)!;
    const chain = buildLocationChain(
      db,
      batch.binId ?? batch.shelfId ?? batch.roomId ?? batch.warehouseId
    );
    const path = chain.map((loc) => loc.name).join(" › ");
    const daysToExpiry = differenceInDays(
      new Date(batch.expiryDate),
      now
    );
    return {
      medicine,
      batch,
      locationPath: path,
      daysToExpiry,
    };
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            Batch-wise Inventory
          </h3>
          <p className="text-xs text-slate-500">
            FIFO / FEFO ready with complete location traceability.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-400">
          {rows.length} batches
        </span>
      </div>
      <div className="max-h-[400px] overflow-y-auto">
        <table className="min-w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-6 py-3">Medicine</th>
              <th className="px-6 py-3">Batch / GRIN</th>
              <th className="px-6 py-3">Available</th>
              <th className="px-6 py-3">Expiry</th>
              <th className="px-6 py-3">Storage</th>
              <th className="px-6 py-3">Location</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((row) => (
              <tr key={row.batch.id}>
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900">
                    {row.medicine.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    ABC {row.medicine.abcClass} · VED {row.medicine.vedClass}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-800">
                    {row.batch.batchNumber}
                  </div>
                  <div className="text-xs text-slate-500">
                    GRIN {row.batch.grinId}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="font-semibold text-slate-900">
                    {row.batch.qtyAvailable.toLocaleString()}{" "}
                    {row.medicine.unitOfMeasure}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-800">
                    {format(new Date(row.batch.expiryDate), "dd MMM yyyy")}
                  </div>
                  <div
                    className={`text-xs font-semibold ${
                      row.daysToExpiry < 30
                        ? "text-rose-600"
                        : row.daysToExpiry < 90
                        ? "text-amber-600"
                        : "text-emerald-600"
                    }`}
                  >
                    {row.daysToExpiry} days
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                    {row.batch.storageCondition}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs text-slate-600">
                  {row.locationPath}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
