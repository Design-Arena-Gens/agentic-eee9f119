import { AppShell } from "@/components/layout/AppShell";
import { RequisitionTable } from "@/components/tables/RequisitionTable";
import { RequisitionForm } from "@/components/forms/RequisitionForm";
import { readDatabase } from "@/lib/dataStore";

export default async function RequisitionsPage() {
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
            Material Requisitions
          </h1>
          <p className="text-sm text-slate-500">
            Smart approvals, regional validations and emergency overrides.
          </p>
        </div>
        <RequisitionTable />
        <RequisitionForm medicines={medicines} warehouses={warehouses} />
      </div>
    </AppShell>
  );
}
