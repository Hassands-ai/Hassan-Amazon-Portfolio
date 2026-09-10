import type { ReactNode } from "react";

type VisualStatProps = {
  value: string;
  label: string;
  detail?: string;
  icon?: ReactNode;
  accent?: "blue" | "cyan" | "orange" | "violet";
};

export default function VisualStat({
  value,
  label,
  detail,
  icon,
  accent = "blue",
}: VisualStatProps) {
  const accents = {
    blue: "text-blue-500 bg-blue-500/10",
    cyan: "text-cyan-500 bg-cyan-500/10",
    orange: "text-orange-500 bg-orange-500/10",
    violet: "text-violet-500 bg-violet-500/10",
  };

  return (
    <div className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/[0.14]">
      
      <div className="flex items-start justify-between gap-4">

        <div>
          <p className="text-2xl font-black tracking-[-0.04em] text-white sm:text-3xl">
            {value}
          </p>

          <p className="mt-1 text-[9px] font-black uppercase tracking-[0.14em] text-slate-500">
            {label}
          </p>
        </div>

        {icon && (
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${accents[accent]}`}
          >
            {icon}
          </div>
        )}

      </div>

      {detail && (
        <p className="mt-4 text-[9px] leading-5 text-slate-600">
          {detail}
        </p>
      )}

    </div>
  );
}