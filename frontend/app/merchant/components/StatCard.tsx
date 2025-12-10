import React from "react";

interface StatCardProps {
  label: string;
  value: string;
  trendLabel?: string;
  trendPositive?: boolean;
}

export function StatCard({ label, value, trendLabel, trendPositive }: StatCardProps) {
  return (
    <div className="flex flex-1 min-w-[180px] min-h-[140px] flex-col rounded-2xl border border-slate-100 bg-white px-6 py-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3e8ff]">
          <img
            src="/Buttons.svg"
            alt="stat icon"
            className="h-4 w-4"
          />
        </div>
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
