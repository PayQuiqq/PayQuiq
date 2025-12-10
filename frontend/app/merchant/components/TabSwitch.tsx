import React from "react";

interface TabSwitchProps {
  tabs: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
}

export function TabSwitch({ tabs, value, onChange }: TabSwitchProps) {
  return (
    <div className="flex w-full gap-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          className={`flex-1 px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff00b8]/70 ${
            value === tab.value
              ? "bg-[#f3e8ff] text-[#6e00ff]"
              : "text-slate-500 hover:bg-slate-50"
          }`}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
