"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Layers3,
  Target,
  TrendingUp,
} from "lucide-react";

const capabilities = [
  "Amazon Seller Central Management",
  "Private Label Brand Management",
  "Amazon PPC Management",
  "Amazon SEO & Keyword Research",
  "Listing Optimization",
  "Product Research & Launches",
  "FBA Inventory & Shipment Planning",
  "Flat File & Catalog Management",
];

const stats = [
  {
    value: "4+",
    label: "Years Experience",
  },
  {
    value: "360°",
    label: "Amazon Operations",
  },
  {
    value: "PPC",
    label: "Campaign Management",
  },
  {
    value: "SEO",
    label: "Listing Growth",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-180px] top-[120px] h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-[120px]" />

        <div className="absolute right-[-180px] bottom-[80px] h-[420px] w-[420px] rounded-full bg-indigo-100/30 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section intro */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            About Hassan
          </div>

          <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            More than a VA.
            <br />

            <span className="text-blue-600">
              An Amazon growth partner.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            I help Private Label brands manage and grow their Amazon
            businesses through structured operations, marketplace
            strategy, PPC, SEO, listing optimization, and data-driven
            decision making.
          </p>
        </motion.div>

        {/* Main layout */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">

          {/* Left - profile story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-slate-950 p-8 text-white shadow-2xl shadow-slate-900/10 sm:p-10"
          >
            {/* Decorative glow */}
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600">
                  <Target className="h-6 w-6" />
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
                    My Approach
                  </p>

                  <h3 className="mt-1 text-2xl font-bold">
                    Strategy + Execution
                  </h3>
                </div>
              </div>

              <div className="mt-8 space-y-5 text-[15px] leading-7 text-slate-300">
                <p>
                  Amazon growth requires more than simply completing
                  Seller Central tasks. Every listing, keyword,
                  campaign, inventory decision, and catalog update can
                  affect a brand&apos;s performance.
                </p>

                <p>
                  My approach combines marketplace operations with
                  strategic thinking — identifying opportunities,
                  implementing changes, monitoring performance, and
                  continuously improving the Amazon business.
                </p>

                <p>
                  I work across the Private Label lifecycle, including
                  product research, listing development, PPC,
                  SEO, launches, inventory planning, catalog
                  management, and brand content.
                </p>
              </div>

              <div className="mt-9 border-t border-white/10 pt-7">
                <div className="flex flex-wrap gap-3">
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                    Amazon Seller Central
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                    Private Label
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                    PPC
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                    SEO
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right */}
          <div className="space-y-8">

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <p className="text-3xl font-bold tracking-tight text-slate-950">
                    {stat.value}
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Expertise */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="rounded-[28px] border border-slate-200 bg-slate-50 p-7 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">
                    Expertise
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-slate-950">
                    What I Handle
                  </h3>
                </div>

                <div className="hidden h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm sm:flex">
                  <Layers3 className="h-5 w-5 text-blue-600" />
                </div>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {capabilities.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl bg-white p-3.5 shadow-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                    <span className="text-sm font-medium leading-5 text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#services"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:text-blue-700"
              >
                Explore my services

                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <BarChart3 className="h-6 w-6 text-blue-600" />

            <h4 className="mt-4 font-bold text-slate-950">
              Data Driven
            </h4>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Decisions based on marketplace data, keywords,
              campaigns, listings, and performance.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <TrendingUp className="h-6 w-6 text-blue-600" />

            <h4 className="mt-4 font-bold text-slate-950">
              Growth Focused
            </h4>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Focused on improving visibility, conversion,
              efficiency, and sustainable brand growth.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <Target className="h-6 w-6 text-blue-600" />

            <h4 className="mt-4 font-bold text-slate-950">
              Execution First
            </h4>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Practical hands-on Amazon operations instead of
              generic strategy alone.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}