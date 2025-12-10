import React from "react";

interface StatCardProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
  trendLabel?: string;
  trendPositive?: boolean;
}

export function StatCard({ label, value, icon, trendLabel, trendPositive }: StatCardProps) {
  return (
    <div className="flex flex-1 min-w-[180px] flex-col rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        {icon && (
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f3e8ff] text-[#6e00ff]">
            {icon}
          </div>
        )}
      </div>
      <div className="mb-1 text-2xl font-semibold text-slate-900">{value}</div>
      {trendLabel && (
        <div
          className={`text-xs font-medium ${
            trendPositive ? "text-emerald-500" : "text-rose-500"
          }`}
        >
          {trendLabel}
        </div>
      )}
    </div>
  );
}
