"use client";

import { useState, useTransition } from "react";

export function TransferForm({
  batches,
  locations,
}: {
  batches: { id: string; label: string }[];
  locations: { id: string; name: string }[];
}) {
  const [batchId, setBatchId] = useState<string>("");
  const [qty, setQty] = useState<number>(0);
  const [toLocationId, setToLocationId] = useState<string>("");
  const [priority, setPriority] = useState<"normal" | "emergency">("normal");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    startTransition(async () => {
      const response = await fetch("/api/stock/transfer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-role": "warehouse-staff",
          "x-user-id": "warehouse.staff@bavya",
        },
        body: JSON.stringify({
          batchId,
          qty,
          toBinId: toLocationId,
          priority,
          notes: "Internal relocation update",
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(`Error: ${result.error}`);
        return;
      }
      setMessage("Stock relocation captured with audit trail.");
      setBatchId("");
      setQty(0);
      setToLocationId("");
    });
  };

  return (
    <form
      onSubmit={submit}
      className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h3 className="text-sm font-semibold text-slate-800">
          Internal Transfer (FIFO / FEFO)
        </h3>
        <p className="text-xs text-slate-500">
          Maintain batch integrity as stock moves across the warehouse stack.
        </p>
      </div>
      <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
        Batch
        <select
          required
          value={batchId}
          onChange={(event) => setBatchId(event.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
        >
          <option value="">Select batch</option>
          {batches.map((batch) => (
            <option key={batch.id} value={batch.id}>
              {batch.label}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
        Quantity to Move
        <input
          required
          type="number"
          min={1}
          value={qty || ""}
          onChange={(event) => setQty(Number(event.target.value))}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
        />
      </label>
      <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
        Destination Bin / Shelf
        <select
          required
          value={toLocationId}
          onChange={(event) => setToLocationId(event.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
        >
          <option value="">Select destination</option>
          {locations.map((location) => (
            <option key={location.id} value={location.id}>
              {location.name}
            </option>
          ))}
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
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {isPending ? "Recording..." : "Record Transfer"}
      </button>
      {message && (
        <div className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">
          {message}
        </div>
      )}
    </form>
  );
}

