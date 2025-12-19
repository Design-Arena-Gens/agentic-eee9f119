"use client";

import { useState } from "react";
import { Bars3Icon } from "@heroicons/react/24/outline";
import { Sidebar } from "./Sidebar";

export function Topbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="flex items-center justify-between px-4 py-3 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            className="rounded-lg border border-slate-200 p-2 lg:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            <Bars3Icon className="h-5 w-5 text-slate-700" />
          </button>
          <div>
            <p className="text-xs uppercase tracking-wide text-sky-600">
              108/104/1962 Emergency Projects
            </p>
            <h2 className="text-lg font-semibold text-slate-900">
              BAVYA Command Center
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-600">
          <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-700">
            Real-time Alerts
          </span>
          <span>State Project Manager</span>
        </div>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <Sidebar variant="mobile" />
        </div>
      )}
    </header>
  );
}
