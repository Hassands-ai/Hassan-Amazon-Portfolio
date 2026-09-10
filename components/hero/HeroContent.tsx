"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Boxes,
  Search,
  Rocket,
} from "lucide-react";

import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

const services = [
  {
    icon: BarChart3,
    label: "Amazon PPC",
  },
  {
    icon: Search,
    label: "Amazon SEO",
  },
  {
    icon: Rocket,
    label: "Product Launch",
  },
  {
    icon: Boxes,
    label: "Inventory Planning",
  },
];

export default function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      className="max-w-3xl"
    >
      {/* Professional Badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm"
      >
        <span className="flex h-2 w-2 rounded-full bg-blue-600" />

        Amazon Private Label Brand Manager
      </motion.div>

      {/* Main Heading */}
      <h1 className="text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
        Helping Amazon Brands{" "}
        <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 bg-clip-text text-transparent">
          Scale & Grow.
        </span>
      </h1>

      {/* Description */}
      <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
        I help Private Label brands grow on Amazon through
        data-driven PPC, SEO, listing optimization, product
        launches, inventory planning, and strategic brand
        management.
      </p>

      {/* Service Highlights */}
      <div className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              key={service.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.2 + index * 0.08,
              }}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3 py-3 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
            >
              <Icon className="h-4 w-4 shrink-0 text-blue-600" />

              <span className="text-xs font-semibold text-slate-700">
                {service.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Buttons */}
      <HeroButtons />

      {/* Stats */}
      <HeroStats />
    </motion.div>
  );
}