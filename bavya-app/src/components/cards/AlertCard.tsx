import { ReactNode } from "react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

export function AlertCard({
  title,
  description,
  action,
  tone = "warning",
}: {
  title: string;
  description: string;
  action?: ReactNode;
  tone?: "warning" | "danger" | "info";
}) {
  const toneClasses: Record<typeof tone, string> = {
    warning: "border-amber-200 bg-amber-50 text-amber-700",
    danger: "border-rose-200 bg-rose-50 text-rose-700",
    info: "border-sky-200 bg-sky-50 text-sky-700",
  };
  const Icon = ExclamationTriangleIcon;
  return (
    <div
      className={`flex flex-col gap-3 rounded-xl border p-4 text-sm ${toneClasses[tone]}`}
    >
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 flex-none" />
        <div>
          <p className="font-semibold">{title}</p>
          <p className="mt-1 text-xs">{description}</p>
        </div>
      </div>
      {action && <div className="flex justify-end">{action}</div>}
    </div>
  );
}

