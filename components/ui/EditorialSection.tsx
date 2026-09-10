import type { ReactNode } from "react";
import SectionLabel from "@/components/ui/SectionLabel";

type EditorialSectionProps = {
  number?: string;
  label: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
  variant?: "dark" | "light";
  reverse?: boolean;
  className?: string;
};

export default function EditorialSection({
  number,
  label,
  title,
  description,
  children,
  variant = "dark",
  reverse = false,
  className = "",
}: EditorialSectionProps) {
  const dark = variant === "dark";

  return (
    <section
      className={`relative overflow-hidden ${
        dark
          ? "bg-[#090a0c] text-white"
          : "bg-[#f5f3ee] text-slate-950"
      } ${className}`}
    >
      <div className="section-container py-20 sm:py-24 lg:py-32">

        <div
          className={`grid items-center gap-14 lg:grid-cols-2 lg:gap-20 ${
            reverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >

          <div>

            <div className="flex items-center gap-4">

              <span
                className={`text-[10px] font-black tracking-[0.16em] ${
                  dark ? "text-slate-600" : "text-slate-400"
                }`}
              >
                {number}
              </span>

              <span
                className={`h-px w-10 ${
                  dark ? "bg-white/15" : "bg-slate-900/15"
                }`}
              />

              <SectionLabel variant={dark ? "dark" : "light"}>
                {label}
              </SectionLabel>

            </div>

            <h2
              className={`mt-7 text-[clamp(2.6rem,5vw,5rem)] font-black leading-[.95] tracking-[-0.06em] ${
                dark ? "text-white" : "text-slate-950"
              }`}
            >
              {title}
            </h2>

            {description && (
              <p
                className={`mt-6 max-w-xl text-sm leading-7 sm:text-base ${
                  dark ? "text-slate-500" : "text-slate-600"
                }`}
              >
                {description}
              </p>
            )}

          </div>

          <div className="min-w-0">
            {children}
          </div>

        </div>

      </div>
    </section>
  );
}