"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BarChart3,
  Search,
  TrendingUp,
  ShoppingCart,
} from "lucide-react";

export default function HeroImage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, x: 30 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="relative mx-auto w-full max-w-[500px]"
    >
      {/* Main glow */}
      <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl" />

      {/* Main profile card */}
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[390px] overflow-hidden rounded-[2rem] border border-white bg-white p-3 shadow-2xl shadow-slate-900/10">
        <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-slate-100">
          <Image
            src="/images/profile/profile.png"
            alt="Hassan Iqbal - Amazon Private Label Brand Manager"
            fill
            priority
            sizes="(max-width: 768px) 80vw, 390px"
            className="object-cover object-top"
          />

          {/* Image overlay */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-6 pt-24">
            <p className="text-sm font-medium text-blue-200">
              Amazon Private Label
            </p>

            <h2 className="mt-1 text-2xl font-bold text-white">
              Hassan Iqbal
            </h2>

            <p className="mt-1 text-sm text-slate-200">
              Brand Manager & E-commerce Specialist
            </p>
          </div>
        </div>
      </div>

      {/* Experience floating card */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-5 top-16 hidden rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <TrendingUp className="h-5 w-5" />
          </div>

          <div>
            <p className="text-xl font-bold text-slate-950">
              4+
            </p>

            <p className="text-xs text-slate-500">
              Years Experience
            </p>
          </div>
        </div>
      </motion.div>

      {/* PPC card */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-5 top-28 hidden rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <BarChart3 className="h-5 w-5" />
          </div>

          <div>
            <p className="text-sm font-bold text-slate-900">
              PPC
            </p>

            <p className="text-xs text-slate-500">
              Campaign Management
            </p>
          </div>
        </div>
      </motion.div>

      {/* SEO card */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
            <Search className="h-5 w-5" />
          </div>

          <div>
            <p className="text-sm font-bold text-slate-900">
              Amazon SEO
            </p>

            <p className="text-xs text-slate-500">
              Keyword & Listing Growth
            </p>
          </div>
        </div>
      </motion.div>

      {/* Growth card */}
      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{
          duration: 4.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-4 -right-4 hidden rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <ShoppingCart className="h-5 w-5" />
          </div>

          <div>
            <p className="text-sm font-bold text-slate-900">
              Brand Growth
            </p>

            <p className="text-xs text-slate-500">
              Data-Driven Strategy
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}