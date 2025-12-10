"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/merchant" },
  { label: "Send Payment", href: "/merchant/send" },
  { label: "Receive", href: "/merchant/receive" },
  { label: "Transactions", href: "/merchant/transactions" },
  { label: "Settings", href: "/merchant/settings" },
];

export function MerchantSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-shrink-0 border-r border-slate-200 bg-white/80 px-4 py-6 shadow-sm md:flex md:flex-col">
      <div className="mb-6 rounded-2xl bg-slate-900 p-4 text-white">
        <div className="mb-3 text-sm font-medium">Connect Wallet</div>
        <div className="mb-2 truncate text-xs text-slate-300">
          0x742d...f0bE
        </div>
        <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-500">
          Connected
        </span>
      </div>

      <nav className="flex-1 space-y-1 text-sm font-medium text-slate-600">
        {navItems.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center rounded-xl px-3 py-2.5 transition-colors ${
                active
                  ? "bg-[#f3e8ff] text-[#6e00ff]"
                  : "hover:bg-slate-100"
              }`}
            >
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <button className="mt-6 w-full rounded-xl border border-slate-200 px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-50">
        Disconnect
      </button>
    </aside>
  );
}
