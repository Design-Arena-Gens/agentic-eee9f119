import { AppShell } from "@/components/layout/AppShell";
import { InventoryTable } from "@/components/tables/InventoryTable";
import { ReceiveStockForm } from "@/components/forms/ReceiveStockForm";
import { readDatabase } from "@/lib/dataStore";

export default async function InventoryPage() {
  const db = await readDatabase();
  const medicines = db.medicines.map((medicine) => ({
    id: medicine.id,
    name: medicine.name,
  }));
  const warehouses = db.locations
    .filter((location) => location.type === "warehouse")
    .map((location) => ({
      id: location.id,
      name: location.name,
      project: location.project,
    }));

  return (
    <AppShell>
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Pharmaceutical Inventory Lifecycle
          </h1>
          <p className="text-sm text-slate-500">
            Gate entry, batch traceability and storage hierarchy mapping.
          </p>
        </div>
        <InventoryTable />
        <ReceiveStockForm medicines={medicines} warehouses={warehouses} />
      </div>
    </AppShell>
  );
}
