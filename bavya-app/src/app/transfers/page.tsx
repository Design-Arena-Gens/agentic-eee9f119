import { AppShell } from "@/components/layout/AppShell";
import { TransferForm } from "@/components/forms/TransferForm";
import { InventoryTable } from "@/components/tables/InventoryTable";
import { readDatabase } from "@/lib/dataStore";

export default async function TransfersPage() {
  const db = await readDatabase();
  const batches = db.batches.map((batch) => ({
    id: batch.id,
    label: `${batch.batchNumber} · ${batch.qtyAvailable} units`,
  }));
  const bins = db.locations
    .filter((location) => location.type === "bin")
    .map((location) => ({
      id: location.id,
      name: location.name,
    }));

  return (
    <AppShell>
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Stock Movement Control
          </h1>
          <p className="text-sm text-slate-500">
            Enforce FIFO/FEFO picking, approvals and audit-compliant transfers.
          </p>
        </div>
        <TransferForm batches={batches} locations={bins} />
        <InventoryTable />
      </div>
    </AppShell>
  );
}
