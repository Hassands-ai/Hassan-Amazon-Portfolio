import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
  variant?: "dark" | "light" | "technical" | "business";
  className?: string;
};

export default function PageShell({
  children,
  variant = "dark",
  className = "",
}: PageShellProps) {
  const backgrounds = {
    dark: "bg-editorial-dark text-white",
    light: "bg-editorial-light text-slate-950",
    technical: "bg-technical text-white",
    business: "bg-business text-slate-950",
  };

  return (
    <main
      className={`min-h-screen overflow-hidden ${backgrounds[variant]} ${className}`}
    >
      {children}
    </main>
  );
}