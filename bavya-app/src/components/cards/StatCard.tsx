import { ReactNode } from "react";

export function StatCard({
  title,
  value,
  accent,
  icon,
  subtitle,
}: {
  title: string;
  value: ReactNode;
  accent?: "sky" | "emerald" | "amber" | "rose";
  icon?: ReactNode;
  subtitle?: string;
}) {
  const accentClasses: Record<
    NonNullable<typeof accent>,
    { text: string; badge: string }
  > = {
    sky: {
      text: "text-sky-600",
      badge: "bg-sky-100 text-sky-700",
    },
    emerald: {
      text: "text-emerald-600",
      badge: "bg-emerald-100 text-emerald-700",
    },
    amber: {
      text: "text-amber-600",
      badge: "bg-amber-100 text-amber-700",
    },
    rose: {
      text: "text-rose-600",
      badge: "bg-rose-100 text-rose-700",
    },
  };

  const accentStyle = accent ? accentClasses[accent] : undefined;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {title}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <div className="text-3xl font-semibold text-slate-900">{value}</div>
            {accent && (
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${accentStyle?.badge}`}>
                {subtitle}
              </span>
            )}
          </div>
          {subtitle && !accent && (
            <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
          )}
        </div>
        {icon}
      </div>
    </div>
  );
}

