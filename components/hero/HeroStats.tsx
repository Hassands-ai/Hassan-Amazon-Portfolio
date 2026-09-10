"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Megaphone,
  Globe2,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    value: "4+",
    label: "Years Experience",
    icon: CalendarDays,
  },
  {
    value: "PPC",
    label: "Scaling Specialist",
    icon: Megaphone,
  },
  {
    value: "SEO",
    label: "Listing Growth",
    icon: TrendingUp,
  },
  {
    value: "4",
    label: "Marketplaces",
    icon: Globe2,
  },
];

export default function HeroStats() {
  return (
    <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-slate-200 pt-7 sm:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.45 + index * 0.08,
            }}
            className="group"
          >
            <div className="mb-2 flex items-center gap-2">
              <Icon className="h-4 w-4 text-blue-600" />

              <span className="text-2xl font-bold text-slate-950">
                {stat.value}
              </span>
            </div>

            <p className="text-xs font-medium text-slate-500">
              {stat.label}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}