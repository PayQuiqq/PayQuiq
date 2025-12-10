interface QuickActionCardProps {
  label: string;
  active?: boolean;
}

export function QuickActionCard({ label, active }: QuickActionCardProps) {
  return (
    <button
      className={`flex flex-1 items-center justify-center rounded-2xl border px-4 py-5 text-sm font-medium transition-colors ${
        active
          ? "border-transparent bg-gradient-to-r from-[#6e00ff] to-[#ff00b8] text-white shadow-md shadow-[#6e00ff]/40"
          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
      }`}
    >
      {label}
    </button>
  );
}
