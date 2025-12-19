import { readDatabase } from "@/lib/dataStore";
import { calculateDepreciation } from "@/lib/inventory";
import { format } from "date-fns";

export async function AssetTable() {
  const db = await readDatabase();
  const rows = await Promise.all(
    db.assets.map(async (asset) => {
      const depreciation = await calculateDepreciation(
        asset.acquisitionDate,
        asset.cost,
        asset.depreciationRate
      );
      const location = db.locations.find((loc) => loc.id === asset.locationId);
      return {
        asset,
        depreciation,
        locationName: location?.name ?? "Unknown",
      };
    })
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            Asset Fleet Health
          </h3>
          <p className="text-xs text-slate-500">
            Medical equipment & IT assets with maintenance and calibration.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-400">
          {rows.length} assets
        </span>
      </div>
      <div className="max-h-[320px] overflow-y-auto">
        <table className="min-w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-6 py-3">Asset</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Location</th>
              <th className="px-6 py-3">Next Maintenance</th>
              <th className="px-6 py-3">Depreciated Value</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white text-sm">
            {rows.map(({ asset, depreciation, locationName }) => (
              <tr key={asset.id}>
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900">
                    {asset.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    Tag {asset.assetTag} · SN {asset.serialNumber}
                  </div>
                </td>
                <td className="px-6 py-4 capitalize text-slate-600">
                  {asset.category} · {asset.subtype}
                </td>
                <td className="px-6 py-4 text-slate-600">{locationName}</td>
                <td className="px-6 py-4 text-slate-600">
                  {format(new Date(asset.nextMaintenanceDate), "dd MMM yyyy")}
                </td>
                <td className="px-6 py-4 font-semibold text-slate-900">
                  ₹{Math.round(depreciation).toLocaleString("en-IN")}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      asset.status === "active"
                        ? "bg-emerald-100 text-emerald-700"
                        : asset.status === "in-maintenance"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {asset.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

