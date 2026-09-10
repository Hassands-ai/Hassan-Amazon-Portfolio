"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
} from "lucide-react";

export default function HeroButtons() {
  return (
    <div className="mt-9 flex flex-col gap-4 sm:flex-row">
      <motion.a
        href="#contact"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
      >
        <BriefcaseBusiness className="h-5 w-5" />

        Let's Work Together

        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </motion.a>

      <motion.a
        href="#portfolio"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-800 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
      >
        View My Work
      </motion.a>
    </div>
  );
}