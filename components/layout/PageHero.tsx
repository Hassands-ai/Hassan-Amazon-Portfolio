import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import VisualGrid from "@/components/ui/VisualGrid";
import GlowOrb from "@/components/ui/GlowOrb";

type PageHeroProps = {
  number?: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
  variant?: "dark" | "light";
  ctaText?: string;
  ctaHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
};

export default function PageHero({
  number,
  eyebrow,
  title,
  description,
  children,
  variant = "dark",
  ctaText,
  ctaHref,
  secondaryText,
  secondaryHref,
}: PageHeroProps) {
  const dark = variant === "dark";

  return (
    <section
      className={`relative overflow-hidden ${
        dark
          ? "bg-[#090a0c] text-white"
          : "bg-[#f5f3ee] text-slate-950"
      }`}
    >
      <VisualGrid
        variant={dark ? "dark" : "light"}
        size="large"
        opacity="low"
      />

      <GlowOrb
        color="blue"
        size="large"
        position="-right-48 -top-48"
      />

      <GlowOrb
        color={dark ? "cyan" : "orange"}
        size="medium"
        position="-left-32 bottom-0"
      />

      <div className="section-container relative py-20 sm:py-24 lg:py-32">

        <div className="grid items-end gap-14 lg:grid-cols-[1.05fr_.95fr]">

          <div className="max-w-4xl">

            <SectionLabel
              number={number}
              variant={dark ? "dark" : "light"}
            >
              {eyebrow}
            </SectionLabel>

            <h1
              className={`mt-7 text-[clamp(3.2rem,8vw,7rem)] font-black leading-[.9] tracking-[-0.065em] ${
                dark ? "text-white" : "text-slate-950"
              }`}
            >
              {title}
            </h1>

            {description && (
              <p
                className={`mt-7 max-w-2xl text-base leading-8 sm:text-lg ${
                  dark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                {description}
              </p>
            )}

            {(ctaText || secondaryText) && (
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">

                {ctaText && ctaHref && (
                  <Link
                    href={ctaHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-black text-white shadow-[0_15px_45px_rgba(37,99,235,.22)] transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
                  >
                    {ctaText}
                    <ArrowRight size={16} />
                  </Link>
                )}

                {secondaryText && secondaryHref && (
                  <Link
                    href={secondaryHref}
                    className={`inline-flex min-h-[48px] items-center justify-center rounded-xl border px-6 py-3 text-sm font-bold transition duration-300 hover:-translate-y-1 ${
                      dark
                        ? "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07] hover:text-white"
                        : "border-slate-900/10 bg-white/50 text-slate-700 hover:bg-white"
                    }`}
                  >
                    {secondaryText}
                  </Link>
                )}

              </div>
            )}

          </div>

          {children && (
            <div className="relative lg:justify-self-end">
              {children}
            </div>
          )}

        </div>

      </div>
    </section>
  );
}