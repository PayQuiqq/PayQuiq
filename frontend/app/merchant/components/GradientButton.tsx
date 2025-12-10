import React from "react";

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function GradientButton({ children, className = "", ...props }: GradientButtonProps) {
  return (
    <button
      className={`w-full rounded-2xl bg-gradient-to-r from-[#c800ff] to-[#2d0036] px-6 py-4 text-base font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] flex items-center justify-center gap-3 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
