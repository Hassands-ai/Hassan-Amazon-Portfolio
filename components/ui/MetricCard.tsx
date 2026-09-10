import { LucideIcon } from "lucide-react";

type MetricCardProps = {
  value: string;
  label: string;
  description?: string;
  icon: LucideIcon;
};

export default function MetricCard({
  value,
  label,
  description,
  icon: Icon,
}: MetricCardProps) {
  return (
    <div className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/25 hover:bg-blue-500/[0.04]">
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
          <Icon size={18} />
        </div>

        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(34,197,94,.7)]" />
      </div>

      <div className="mt-6 text-2xl font-black tracking-tight text-white">
        {value}
      </div>

      <div className="mt-1 text-xs font-black text-slate-300">
        {label}
      </div>

      {description && (
        <p className="mt-2 text-[11px] leading-5 text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}