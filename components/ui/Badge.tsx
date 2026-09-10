import { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  variant?: "blue" | "green" | "orange" | "purple";
};

const variants = {
  blue: "border-blue-400/20 bg-blue-500/10 text-blue-300",
  green: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
  orange: "border-orange-400/20 bg-orange-500/10 text-orange-300",
  purple: "border-purple-400/20 bg-purple-500/10 text-purple-300",
};

export default function Badge({
  children,
  variant = "blue",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.14em] ${variants[variant]}`}
    >
      {children}
    </span>
  );
}