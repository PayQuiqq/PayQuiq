import React from "react";
import Image from "next/image";

interface FeatureCardProps {
  title: string;
  description: string;
  highlighted?: boolean;
  iconSrc?: string;
  iconAlt?: string;
}

export function FeatureCard({
  title,
  description,
  highlighted,
  iconSrc = "/Buttons.svg",
  iconAlt = "Feature icon",
}: FeatureCardProps) {
  return (
    <div
      className={`relative flex h-full min-h-[269px] w-full max-w-[475px] flex-col rounded-[10px] border bg-white p-[30px] text-left shadow-sm transition-shadow ${
        highlighted
          ? "border-[#1f7cff] shadow-[0_0_0_1px_rgba(37,99,235,0.3)]"
          : "border-slate-200 hover:shadow-md"
      }`}
    >
      {iconSrc && (
        <div className="mb-5">
          <Image src={iconSrc} alt={iconAlt} width={32} height={32} />
        </div>
      )}
      <h3 className="mb-2 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-600 md:text-[15px]">
        {description}
      </p>
    </div>
  );
}
