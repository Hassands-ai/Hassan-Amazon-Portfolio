import Link from "next/link";
import { ArrowUpRight, LucideIcon } from "lucide-react";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  icon?: LucideIcon;
};

export default function Button({
  href,
  children,
  variant = "primary",
  icon: Icon = ArrowUpRight,
}: ButtonProps) {
  const primary = variant === "primary";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-black transition-all duration-300 ${
        primary
          ? "bg-blue-600 text-white shadow-[0_12px_35px_rgba(37,99,235,.25)] hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-[0_16px_45px_rgba(37,99,235,.35)]"
          : "border border-white/10 bg-white/[0.04] text-slate-200 hover:border-white/20 hover:bg-white/[0.08]"
      }`}
    >
      {children}

      <Icon
        size={16}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}