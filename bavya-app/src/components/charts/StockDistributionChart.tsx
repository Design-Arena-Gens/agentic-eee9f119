"use client";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export function StockDistributionChart({
  projectTotals,
}: {
  projectTotals: Record<"108" | "104" | "1962", number>;
}) {
  const data = {
    labels: ["108 Emergency", "104 Health Helpline", "1962 Telemedicine"],
    datasets: [
      {
        label: "Units in Stock",
        data: [
          projectTotals["108"],
          projectTotals["104"],
          projectTotals["1962"],
        ],
        backgroundColor: ["#0284c7", "#0ea5e9", "#38bdf8"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-700">
        Stock by Emergency Project
      </h3>
      <div className="mt-4">
        <Pie data={data} />
      </div>
    </div>
  );
}
