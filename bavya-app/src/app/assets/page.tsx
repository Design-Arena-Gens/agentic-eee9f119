import { AppShell } from "@/components/layout/AppShell";
import { AssetTable } from "@/components/tables/AssetTable";
import { readDatabase } from "@/lib/dataStore";
import { scheduleMaintenance } from "@/lib/assets";
import { revalidatePath } from "next/cache";

async function createMaintenance(formData: FormData) {
  "use server";
  await scheduleMaintenance(
    {
      userId: "state.manager@bavya",
      role: "state-project-manager",
    },
    {
      assetId: formData.get("assetId") as string,
      type: formData.get("type") as "preventive" | "corrective" | "calibration",
      scheduledDate: formData.get("scheduledDate") as string,
      technician: formData.get("technician") as string,
      status: "scheduled",
    }
  );
  revalidatePath("/assets");
}

export default async function AssetsPage() {
  const db = await readDatabase();
  return (
    <AppShell>
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Asset Management
          </h1>
          <p className="text-sm text-slate-500">
            Calibration tracking, maintenance scheduling and depreciation.
          </p>
        </div>
        <AssetTable />
        <form
          action={createMaintenance}
          className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-4"
        >
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-slate-800">
              Quick Maintenance Scheduler
            </h3>
            <p className="text-xs text-slate-500">
              Generate service orders for biomedical and IT assets.
            </p>
          </div>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
            Asset
            <select
              required
              name="assetId"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
            >
              <option value="">Select asset</option>
              {db.assets.map((asset) => (
                <option key={asset.id} value={asset.id}>
                  {asset.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
            Type
            <select
              required
              name="type"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
            >
              <option value="preventive">Preventive</option>
              <option value="corrective">Corrective</option>
              <option value="calibration">Calibration</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
            Scheduled Date
            <input
              required
              type="date"
              name="scheduledDate"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
            Technician
            <input
              required
              type="text"
              name="technician"
              placeholder="Service partner"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
          </label>
          <div className="md:col-span-4">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
            >
              Schedule Maintenance
            </button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
