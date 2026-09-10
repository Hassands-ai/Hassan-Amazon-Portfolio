import type { ReactNode } from "react";

type VisualPanelProps = {
  children: ReactNode;
  variant?: "dark" | "light" | "blue" | "technical";
  className?: string;
  glow?: boolean;
};

export default function VisualPanel({
  children,
  variant = "dark",
  className = "",
  glow = true,
}: VisualPanelProps) {
  const variants = {
    dark: "border-white/[0.09] bg-[#101318]",
    light: "border-slate-900/[0.10] bg-white",
    blue: "border-blue-400/20 bg-blue-500/[0.05]",
    technical: "border-cyan-400/10 bg-[#0c1118]",
  };

  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border p-5 shadow-[0_25px_80px_rgba(0,0,0,.16)] sm:p-7 ${variants[variant]} ${className}`}
    >
      {glow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-600/10 blur-[70px]"
        />
      )}

      <div className="relative">
        {children}
      </div>
    </div>
  );
}