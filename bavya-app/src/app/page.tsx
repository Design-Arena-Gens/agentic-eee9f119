import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/cards/StatCard";
import { AlertCard } from "@/components/cards/AlertCard";
import { StockDistributionChart } from "@/components/charts/StockDistributionChart";
import { ABCAnalysisChart } from "@/components/charts/ABCAnalysisChart";
import { InventoryTable } from "@/components/tables/InventoryTable";
import { RequisitionTable } from "@/components/tables/RequisitionTable";
import { AssetTable } from "@/components/tables/AssetTable";
import { ReceiveStockForm } from "@/components/forms/ReceiveStockForm";
import { RequisitionForm } from "@/components/forms/RequisitionForm";
import { TransferForm } from "@/components/forms/TransferForm";
import { buildDashboardSnapshot } from "@/lib/dashboard";
import { readDatabase } from "@/lib/dataStore";

export default async function Home() {
  const dashboard = await buildDashboardSnapshot();
  const db = await readDatabase();
  const medicines = db.medicines.map((med) => ({ id: med.id, name: med.name }));
  const warehouses = db.locations
    .filter((loc) => loc.type === "warehouse")
    .map((loc) => ({ id: loc.id, name: loc.name, project: loc.project }));
  const batches = db.batches.map((batch) => ({
    id: batch.id,
    label: `${batch.batchNumber} · ${batch.qtyAvailable} units`,
  }));
  const bins = db.locations
    .filter((loc) => loc.type === "bin")
    .map((loc) => ({
      id: loc.id,
      name: loc.name,
    }));

  return (
    <AppShell>
      <section className="grid gap-4 lg:grid-cols-4">
        <StatCard
          title="Total Medicines"
          value={dashboard.totalMedicines}
          accent="sky"
          subtitle="Catalog coverage"
        />
        <StatCard
          title="Active Batches"
          value={dashboard.totalBatches}
          accent="emerald"
          subtitle="Traceable lots"
        />
        <StatCard
          title="Critical Assets"
          value={dashboard.totalAssets}
          accent="amber"
          subtitle="Under maintenance watch"
        />
        <StatCard
          title="Imminent Expiries"
          value={dashboard.imminentExpiries}
          accent="rose"
          subtitle="Next 60 days"
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <AlertCard
          title="Emergency Stock Watch"
          description={`${
            dashboard.emergencyStockouts
          } vital medicines below reorder threshold. FEFO auto-allocation ready.`}
          action={
            <button className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-700">
              Prioritize Dispatch
            </button>
          }
          tone="danger"
        />
        <AlertCard
          title="Upcoming Expiry Batches"
          description={`${dashboard.expiringBatches
            .slice(0, 3)
            .map((batch) => batch.batchNumber)
            .join(", ")} approaching expiry.`}
          tone="warning"
        />
        <AlertCard
          title="Maintenance Overview"
          description={`${dashboard.maintenanceHealth.overdue} assets overdue calibration.`}
          action={
            <button className="rounded-lg bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-700">
              Schedule Now
            </button>
          }
          tone="info"
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[2fr,1fr]">
        <InventoryTable />
        <div className="flex flex-col gap-4">
          <StockDistributionChart projectTotals={dashboard.stockByProject} />
          <ABCAnalysisChart
            abc={dashboard.abcDistribution}
            ved={dashboard.vedDistribution}
          />
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <RequisitionTable />
        <AssetTable />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <ReceiveStockForm medicines={medicines} warehouses={warehouses} />
        <RequisitionForm medicines={medicines} warehouses={warehouses} />
        <TransferForm batches={batches} locations={bins} />
      </section>
    </AppShell>
  );
}
