"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  HomeIcon,
  ClipboardDocumentListIcon,
  ArrowsRightLeftIcon,
  CubeIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";

const links = [
  { href: "/", label: "Dashboard", icon: HomeIcon },
  { href: "/inventory", label: "Inventory", icon: CubeIcon },
  { href: "/requisitions", label: "Requisitions", icon: ClipboardDocumentListIcon },
  { href: "/transfers", label: "Transfers", icon: ArrowsRightLeftIcon },
  { href: "/assets", label: "Assets", icon: WrenchScrewdriverIcon },
];

export function Sidebar({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const pathname = usePathname();
  return (
    <aside
      className={clsx(
        "flex-col border-slate-200 bg-white/90 px-4 py-6 shadow-sm",
        variant === "desktop"
          ? "hidden h-screen min-w-64 border-r lg:flex"
          : "w-full border-b"
      )}
    >
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">BAVYA</h1>
        <p className="text-xs text-slate-500">
          Pharmaceutical Inventory & Asset Management
        </p>
      </div>
      <nav className="flex flex-1 flex-col gap-2">
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
                active
                  ? "bg-sky-100 text-sky-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <link.icon className="h-5 w-5" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-8 text-xs text-slate-400">
        Emergency Supply Priority · Complete Audit Trails
      </div>
    </aside>
  );
}
