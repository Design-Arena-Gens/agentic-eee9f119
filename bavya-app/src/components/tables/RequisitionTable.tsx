import { readDatabase } from "@/lib/dataStore";
import { formatDistanceToNow } from "date-fns";

export async function RequisitionTable() {
  const db = await readDatabase();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            Material Requisitions
          </h3>
          <p className="text-xs text-slate-500">
            Approval workflows with emergency overrides for 108 supplies.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-400">
          {db.requisitions.length} requests
        </span>
      </div>
      <div className="max-h-[320px] overflow-y-auto">
        <table className="min-w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-6 py-3">Requisition</th>
              <th className="px-6 py-3">Project</th>
              <th className="px-6 py-3">Priority</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Lines</th>
              <th className="px-6 py-3">Timeline</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white text-sm">
            {db.requisitions.map((req) => (
              <tr key={req.id}>
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900">{req.id}</div>
                  <div className="text-xs text-slate-500">
                    {req.region} · {req.district}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-sky-100 px-2.5 py-1 text-xs font-medium text-sky-700">
                    {req.project}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      req.priority === "emergency"
                        ? "bg-rose-100 text-rose-700"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    {req.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-700">
                    {req.status.replace("-", " ")}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <ul className="space-y-1 text-xs text-slate-500">
                    {req.lines.map((line) => {
                      const medicine = db.medicines.find(
                        (med) => med.id === line.medicineId
                      );
                      return (
                        <li key={line.id}>
                          {medicine?.name ?? line.medicineId} · Requested{" "}
                          {line.requestedQty} · Allocated {line.allocatedQty}
                        </li>
                      );
                    })}
                  </ul>
                </td>
                <td className="px-6 py-4 text-xs text-slate-500">
                  Requested {formatDistanceToNow(new Date(req.submittedAt))} ago
                  {req.approvedAt && (
                    <div>Approved {formatDistanceToNow(new Date(req.approvedAt))} ago</div>
                  )}
                  {req.fulfilledAt && (
                    <div>Fulfilled {formatDistanceToNow(new Date(req.fulfilledAt))} ago</div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

