"use client";

import clsx from "clsx";
import React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

export function Button({
  className,
  variant = "primary",
  fullWidth,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white/70 disabled:opacity-60 disabled:cursor-not-allowed";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-[#ff00b8] text-white shadow-md shadow-[#ff00b8]/40 hover:bg-[#e000a4]",
    secondary:
      "border border-white/60 bg-transparent text-white hover:bg-white/10",
    ghost:
      "bg-transparent text-white hover:bg-white/10",
  };

  return (
    <button
      className={clsx(
        baseClasses,
        variants[variant],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    />
  );
}
