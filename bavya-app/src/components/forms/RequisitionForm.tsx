"use client";

import { useMemo, useState, useTransition } from "react";

interface Line {
  medicineId: string;
  requestedQty: number;
}

const baseLine: Line = {
  medicineId: "",
  requestedQty: 0,
};

export function RequisitionForm({
  medicines,
  warehouses,
}: {
  medicines: { id: string; name: string }[];
  warehouses: { id: string; name: string; project?: string }[];
}) {
  const [project, setProject] = useState<"108" | "104" | "1962">("108");
  const [warehouseId, setWarehouseId] = useState<string>("");
  const [priority, setPriority] = useState<"normal" | "emergency">("normal");
  const [lines, setLines] = useState<Line[]>([{ ...baseLine }]);
  const [comments, setComments] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const filteredWarehouses = useMemo(
    () => warehouses.filter((wh) => !wh.project || wh.project === project),
    [project, warehouses]
  );

  const updateLine = (index: number, changes: Partial<Line>) => {
    setLines((prev) =>
      prev.map((line, idx) => (idx === index ? { ...line, ...changes } : line))
    );
  };

  const addLine = () => {
    setLines((prev) => [...prev, { ...baseLine }]);
  };

  const removeLine = (index: number) => {
    setLines((prev) => prev.filter((_, idx) => idx !== index));
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    const payload = {
      project,
      region: "Madhya Pradesh",
      district: "Indore",
      requestingWarehouseId: warehouseId,
      priority,
      lines: lines
        .filter((line) => line.medicineId && line.requestedQty > 0)
        .map((line, index) => ({
          id: `line-${index}`,
          medicineId: line.medicineId,
          requestedQty: line.requestedQty,
          allocatedQty: 0,
          batchAllocations: [],
        })),
      comments,
    };
    startTransition(async () => {
      const response = await fetch("/api/requisitions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-role": "district-head",
          "x-user-id": "district.head@bavya",
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(`Error: ${result.error}`);
        return;
      }
      setMessage("Requisition submitted for approval.");
      setLines([{ ...baseLine }]);
      setComments("");
    });
  };

  return (
    <form
      onSubmit={submit}
      className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h3 className="text-sm font-semibold text-slate-800">
          Smart Requisition Workflow
        </h3>
        <p className="text-xs text-slate-500">
          Auto-routes approvals with emergency override for 108 ambulances.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Project
          <select
            value={project}
            onChange={(event) =>
              setProject(event.target.value as "108" | "104" | "1962")
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
          >
            <option value="108">108 Emergency Response</option>
            <option value="104">104 Health Helpline</option>
            <option value="1962">1962 Telemedicine</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Priority
          <select
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as "normal" | "emergency")
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
          >
            <option value="normal">Normal</option>
            <option value="emergency">Emergency</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600 md:col-span-2">
          Warehouse / Dispatch Point
          <select
            required
            value={warehouseId}
            onChange={(event) => setWarehouseId(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
          >
            <option value="">Select hub</option>
            {filteredWarehouses.map((warehouse) => (
              <option key={warehouse.id} value={warehouse.id}>
                {warehouse.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="space-y-4">
        {lines.map((line, index) => (
          <div
            key={`line-${index}`}
            className="grid gap-3 rounded-xl bg-slate-50 p-4 md:grid-cols-[1fr,140px,auto]"
          >
            <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
              Medicine
              <select
                required
                value={line.medicineId}
                onChange={(event) =>
                  updateLine(index, { medicineId: event.target.value })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
              >
                <option value="">Select</option>
                {medicines.map((medicine) => (
                  <option key={medicine.id} value={medicine.id}>
                    {medicine.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
              Quantity
              <input
                required
                type="number"
                min={1}
                value={line.requestedQty || ""}
                onChange={(event) =>
                  updateLine(index, {
                    requestedQty: Number(event.target.value),
                  })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </label>
            <div className="flex items-center justify-end">
              {lines.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLine(index)}
                  className="text-xs font-semibold text-rose-600"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={addLine}
          className="rounded-lg border border-sky-200 px-3 py-2 text-xs font-semibold text-sky-600 hover:bg-sky-50"
        >
          + Add Medicine
        </button>
      </div>
      <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
        Comments / Justification
        <textarea
          value={comments}
          onChange={(event) => setComments(event.target.value)}
          className="min-h-[80px] rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
          placeholder="Emergency ambulance replenishment..."
        />
      </label>
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {isPending ? "Submitting..." : "Submit for Approval"}
      </button>
      {message && (
        <div className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">
          {message}
        </div>
      )}
    </form>
  );
}

