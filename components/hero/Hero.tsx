"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Package,
  Search,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-72px)] overflow-hidden bg-slate-950 text-white"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-[-180px] top-[-180px] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="absolute bottom-[-200px] right-[-150px] h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <Container>
        <div className="relative z-10 grid min-h-[calc(100vh-72px)] items-center gap-14 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-20">
          {/* =========================
              LEFT CONTENT
          ========================== */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Amazon Private Label Brand Manager
            </div>

            {/* Main heading */}
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Helping Amazon
              <br />
              Brands{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Scale & Grow.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              I help Private Label brands build, optimize, and grow their
              Amazon businesses through strategic{" "}
              <span className="font-medium text-white">
                PPC, SEO, listing optimization, product launches,
                inventory planning,
              </span>{" "}
              and data-driven brand management.
            </p>

            {/* Expertise tags */}
            <div className="mt-7 flex flex-wrap gap-3">
              {[
                "Amazon PPC",
                "Amazon SEO",
                "Listing Optimization",
                "Product Launch",
                "Inventory Planning",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-slate-200 backdrop-blur"
                >
                  <CheckCircle2 className="h-4 w-4 text-blue-400" />
                  {item}
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Let's Work Together
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-6 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                View My Work
              </a>
            </div>

            {/* Stats */}
            <div className="mt-12 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
              <Stat
                value="4+"
                label="Years Experience"
                icon={<TrendingUp className="h-5 w-5" />}
              />

              <Stat
                value="PPC"
                label="Campaign Management"
                icon={<BarChart3 className="h-5 w-5" />}
              />

              <Stat
                value="SEO"
                label="Listing Growth"
                icon={<Search className="h-5 w-5" />}
              />

              <Stat
                value="4+"
                label="Marketplaces"
                icon={<ShoppingCart className="h-5 w-5" />}
              />
            </div>
          </motion.div>

          {/* =========================
              RIGHT PROFILE
          ========================== */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[500px]"
          >
            {/* Main profile card */}
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.06] p-3 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-[24px]">
                <Image
                  src="/images/profile/profile.png"
                  alt="Hassan Iqbal - Amazon Private Label Brand Manager"
                  width={700}
                  height={850}
                  priority
                  className="h-[560px] w-full object-cover object-center sm:h-[620px]"
                />

                {/* Image gradient */}
                <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

                {/* Name */}
                <div className="absolute bottom-7 left-7">
                  <p className="text-sm font-medium text-blue-300">
                    Amazon Private Label
                  </p>

                  <h2 className="mt-1 text-3xl font-bold">
                    Hassan Iqbal
                  </h2>

                  <p className="mt-1 text-sm text-slate-300">
                    Amazon Brand Manager
                  </p>
                </div>
              </div>
            </div>

            {/* Floating card - experience */}
            <FloatingCard
              className="left-[-30px] top-12 sm:left-[-55px]"
              icon={<TrendingUp className="h-5 w-5" />}
              title="4+ Years"
              subtitle="Amazon Experience"
            />

            {/* Floating card - PPC */}
            <FloatingCard
              className="right-[-25px] top-36 sm:right-[-55px]"
              icon={<BarChart3 className="h-5 w-5" />}
              title="PPC"
              subtitle="Campaign Management"
            />

            {/* Floating card - SEO */}
            <FloatingCard
              className="bottom-28 left-[-30px] sm:left-[-55px]"
              icon={<Search className="h-5 w-5" />}
              title="Amazon SEO"
              subtitle="Keyword & Listing Growth"
            />

            {/* Floating card - Brand Growth */}
            <FloatingCard
              className="bottom-10 right-[-25px] sm:right-[-55px]"
              icon={<ShoppingCart className="h-5 w-5" />}
              title="Brand Growth"
              subtitle="Data-Driven Strategy"
            />

            {/* Bottom badge */}
            <div className="absolute bottom-[-25px] left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-3 shadow-xl backdrop-blur-xl sm:flex">
              <Package className="h-5 w-5 text-blue-400" />

              <div>
                <p className="text-xs text-slate-400">
                  Amazon Private Label
                </p>

                <p className="text-sm font-semibold text-white">
                  Strategy + Execution
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* =========================
   STAT COMPONENT
========================= */

function Stat({
  value,
  label,
  icon,
}: {
  value: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
        {icon}
      </div>

      <div className="text-xl font-bold text-white">{value}</div>

      <div className="mt-1 text-xs leading-5 text-slate-400">
        {label}
      </div>
    </div>
  );
}

/* =========================
   FLOATING CARD
========================= */

function FloatingCard({
  className,
  icon,
  title,
  subtitle,
}: {
  className: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <motion.div
      animate={{ y: [0, -7, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`absolute z-20 hidden items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:flex ${className}`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
        {icon}
      </div>

      <div>
        <p className="text-sm font-bold text-white">{title}</p>

        <p className="mt-0.5 whitespace-nowrap text-xs text-slate-400">
          {subtitle}
        </p>
      </div>
    </motion.div>
  );
}