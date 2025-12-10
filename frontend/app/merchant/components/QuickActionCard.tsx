interface QuickActionCardProps {
  label: string;
  active?: boolean;
}

export function QuickActionCard({ label, active }: QuickActionCardProps) {
  return (
    <button
      className={`flex flex-1 items-center justify-center gap-3 rounded-2xl border px-5 py-6 text-sm font-medium transition-colors ${
        active
          ? "border-transparent bg-gradient-to-r from-[#6e00ff] to-[#ff00b8] text-white shadow-md shadow-[#6e00ff]/40"
          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
      }`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
        <img
          src="/Buttons.svg"
          alt="action icon"
          className="h-4 w-4"
        />
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </button>
  );
}
