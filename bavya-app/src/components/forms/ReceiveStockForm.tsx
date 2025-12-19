"use client";

import { useState, useTransition } from "react";

const defaultPayload = {
  medicineId: "",
  batchNumber: "",
  qtyReceived: 0,
  manufacturingDate: "",
  expiryDate: "",
  storageCondition: "Ambient",
  grinId: "",
  warehouseId: "",
};

export function ReceiveStockForm({ medicines, warehouses }: { medicines: { id: string; name: string }[]; warehouses: { id: string; name: string }[] }) {
  const [payload, setPayload] = useState(defaultPayload);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);
    startTransition(async () => {
      const response = await fetch("/api/stock/receive", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-role": "warehouse-staff",
          "x-user-id": "warehouse.staff@bavya",
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const error = await response.json();
        setMessage(`Error: ${error.error}`);
        return;
      }
      setPayload(defaultPayload);
      setMessage("Batch received and pending QA clearance.");
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h3 className="text-sm font-semibold text-slate-800">
          Gate Entry & Inspection
        </h3>
        <p className="text-xs text-slate-500">
          Capture GRIN details with mandatory batch and storage conditions.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Medicine
          <select
            required
            value={payload.medicineId}
            onChange={(event) =>
              setPayload((prev) => ({
                ...prev,
                medicineId: event.target.value,
              }))
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
          >
            <option value="">Select medicine</option>
            {medicines.map((medicine) => (
              <option key={medicine.id} value={medicine.id}>
                {medicine.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Warehouse
          <select
            required
            value={payload.warehouseId}
            onChange={(event) =>
              setPayload((prev) => ({
                ...prev,
                warehouseId: event.target.value,
              }))
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
          >
            <option value="">Select warehouse</option>
            {warehouses.map((warehouse) => (
              <option key={warehouse.id} value={warehouse.id}>
                {warehouse.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Batch Number
          <input
            required
            type="text"
            value={payload.batchNumber}
            onChange={(event) =>
              setPayload((prev) => ({
                ...prev,
                batchNumber: event.target.value,
              }))
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
            placeholder="Batch reference"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Quantity Received
          <input
            required
            type="number"
            min={1}
            value={payload.qtyReceived || ""}
            onChange={(event) =>
              setPayload((prev) => ({
                ...prev,
                qtyReceived: Number(event.target.value),
              }))
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
            placeholder="Units received"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Manufacturing Date
          <input
            required
            type="date"
            value={payload.manufacturingDate}
            onChange={(event) =>
              setPayload((prev) => ({
                ...prev,
                manufacturingDate: event.target.value,
              }))
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Expiry Date
          <input
            required
            type="date"
            value={payload.expiryDate}
            onChange={(event) =>
              setPayload((prev) => ({
                ...prev,
                expiryDate: event.target.value,
              }))
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Storage Condition
          <select
            value={payload.storageCondition}
            onChange={(event) =>
              setPayload((prev) => ({
                ...prev,
                storageCondition: event.target.value,
              }))
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
          >
            <option value="Cold Chain">Cold Chain</option>
            <option value="Controlled Room">Controlled Room</option>
            <option value="Ambient">Ambient</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          GRIN Reference
          <input
            required
            type="text"
            value={payload.grinId}
            onChange={(event) =>
              setPayload((prev) => ({
                ...prev,
                grinId: event.target.value,
              }))
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
            placeholder="GRIN number"
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {isPending ? "Processing..." : "Record Gate Entry"}
      </button>
      {message && (
        <div className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">
          {message}
        </div>
      )}
    </form>
  );
}

