import type { ReactNode } from "react";

type SectionLabelProps = {
  number?: string;
  children: ReactNode;
  variant?: "dark" | "light" | "blue";
  className?: string;
};

export default function SectionLabel({
  number,
  children,
  variant = "dark",
  className = "",
}: SectionLabelProps) {
  const variants = {
    dark: "text-slate-400",
    light: "text-slate-600",
    blue: "text-blue-600",
  };

  return (
    <div
      className={`inline-flex items-center gap-3 ${variants[variant]} ${className}`}
    >
      {number && (
        <span className="text-[9px] font-black tracking-[0.18em] text-current opacity-60">
          {number}
        </span>
      )}

      <span className="h-px w-7 bg-current opacity-50" />

      <span className="text-[9px] font-black uppercase tracking-[0.22em]">
        {children}
      </span>
    </div>
  );
}