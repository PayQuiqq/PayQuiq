import type React from "react";

interface QuickActionCardProps {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
}

export function QuickActionCard({ label, icon, active }: QuickActionCardProps) {
  return (
    <button
      className={`flex flex-1 flex-col items-center justify-center gap-2 rounded-2xl border px-5 py-6 text-sm font-medium transition-all duration-150 ${
        active
          ? "border-transparent bg-gradient-to-r from-[#6e00ff] to-[#ff00b8] text-white shadow-md shadow-[#6e00ff]/40"
          : "border-slate-200 bg-white text-slate-700 hover:bg-gradient-to-r hover:from-[#f3e8ff] hover:to-[#ffe6fa] hover:scale-[1.03]"
      }`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl">
        {icon}
      </span>
      <span className="mt-1 whitespace-nowrap">{label}</span>
    </button>
  );
}
