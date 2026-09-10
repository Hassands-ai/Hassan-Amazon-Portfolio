import type { ReactNode } from "react";

type PremiumSectionProps = {
  children: ReactNode;
  variant?: "dark" | "light" | "technical" | "business";
  className?: string;
  grid?: boolean;
  noise?: boolean;
  id?: string;
};

export default function PremiumSection({
  children,
  variant = "dark",
  className = "",
  grid = false,
  noise = false,
  id,
}: PremiumSectionProps) {
  const variants = {
    dark: "bg-editorial-dark text-white",
    light: "bg-editorial-light text-slate-950",
    technical: "bg-technical text-white",
    business: "bg-business text-slate-950",
  };

  return (
    <section
      id={id}
      className={`relative overflow-hidden ${variants[variant]} ${
        grid ? "premium-grid" : ""
      } ${noise ? "premium-noise" : ""} ${className}`}
    >
      {children}
    </section>
  );
}