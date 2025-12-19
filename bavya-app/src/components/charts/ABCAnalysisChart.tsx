"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export function ABCAnalysisChart({
  abc,
  ved,
}: {
  abc: Record<"A" | "B" | "C", number>;
  ved: Record<"V" | "E" | "D", number>;
}) {
  const data = {
    labels: ["A / Vital", "B / Essential", "C / Desirable"],
    datasets: [
      {
        label: "ABC Classification",
        data: [abc.A, abc.B, abc.C],
        backgroundColor: "#0369a1",
      },
      {
        label: "VED Classification",
        data: [ved.V, ved.E, ved.D],
        backgroundColor: "#0ea5e9",
      },
    ],
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-700">ABC-VED Matrix</h3>
      <p className="mt-1 text-xs text-slate-500">
        Ensures high-value, vital medicines never run out.
      </p>
      <div className="mt-4">
        <Bar data={data} options={{ responsive: true, maintainAspectRatio: false }} height={260} />
      </div>
    </div>
  );
}

