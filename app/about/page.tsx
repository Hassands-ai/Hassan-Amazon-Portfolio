"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Database,
  Layers3,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  UserRound,
  Workflow,
  Zap,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

/* ==========================================================================
   TYPES
========================================================================== */

interface ValueCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: "blue" | "orange" | "cyan" | "pink";
}

interface JourneyItemProps {
  number: string;
  title: string;
  description: string;
  accent: "orange" | "blue" | "cyan" | "pink";
}

interface ProfileStatProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

/* ==========================================================================
   DATA
========================================================================== */

const valueCards: ValueCardProps[] = [
  {
    icon: Target,
    title: "Business-focused execution",
    description:
      "Amazon tasks are approached as part of a larger business objective, with attention to visibility, conversion, operational efficiency, and sustainable marketplace growth.",
    accent: "blue",
  },
  {
    icon: Search,
    title: "Research before decisions",
    description:
      "Product, keyword, competitor, listing, and advertising decisions are supported by structured research and marketplace analysis.",
    accent: "orange",
  },
  {
    icon: BarChart3,
    title: "Performance awareness",
    description:
      "Relevant marketplace signals and KPIs are considered when evaluating performance, identifying opportunities, and deciding what should be optimized.",
    accent: "cyan",
  },
  {
    icon: Workflow,
    title: "Structured operations",
    description:
      "Listings, catalog tasks, FBA workflows, PPC activities, inventory processes, and reporting are handled through organized workflows.",
    accent: "pink",
  },
];

const journeyItems: JourneyItemProps[] = [
  {
    number: "01",
    title: "Amazon & E-commerce Foundation",
    description:
      "Built practical experience across Amazon marketplace operations, listings, PPC, product research, inventory, catalog workflows, and e-commerce execution.",
    accent: "orange",
  },
  {
    number: "02",
    title: "Operational Depth",
    description:
      "Developed hands-on understanding of the day-to-day processes required to keep products, campaigns, inventory, and marketplace data organized.",
    accent: "blue",
  },
  {
    number: "03",
    title: "Analytical Growth",
    description:
      "Expanded into Data Science, analytics, machine learning, and AI, strengthening the ability to work with data and evaluate business problems.",
    accent: "cyan",
  },
  {
    number: "04",
    title: "Integrated Approach",
    description:
      "Today, Amazon expertise and analytical thinking come together to support better research, execution, optimization, reporting, and decision-making.",
    accent: "pink",
  },
];

const capabilityPoints = [
  "Amazon Seller Central",
  "Amazon listings & SEO",
  "Amazon PPC",
  "Product research & hunting",
  "FBA & inventory operations",
  "Catalog & flat-file management",
  "Analytics & reporting",
  "Data Science & AI",
];

const accentClasses = {
  blue: {
    icon: "border-blue-400/20 bg-blue-500/10 text-blue-300",
    text: "text-blue-400",
    glow: "bg-blue-500/10",
    border: "hover:border-blue-400/25",
  },
  orange: {
    icon: "border-orange-400/20 bg-orange-500/10 text-orange-300",
    text: "text-orange-400",
    glow: "bg-orange-500/10",
    border: "hover:border-orange-400/25",
  },
  cyan: {
    icon: "border-cyan-400/20 bg-cyan-500/10 text-cyan-300",
    text: "text-cyan-400",
    glow: "bg-cyan-500/10",
    border: "hover:border-cyan-400/25",
  },
  pink: {
    icon: "border-pink-400/20 bg-pink-500/10 text-pink-300",
    text: "text-pink-400",
    glow: "bg-pink-500/10",
    border: "hover:border-pink-400/25",
  },
};

/* ==========================================================================
   MAIN PAGE
========================================================================== */

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060a11] text-white">

      {/* ==================================================================
          HERO
      ================================================================== */}

      <section className="relative overflow-hidden border-b border-white/[0.07]">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -left-40 -top-40 h-[650px] w-[650px] rounded-full bg-blue-600/[0.12] blur-[150px]" />

          <div className="absolute -right-40 top-20 h-[550px] w-[550px] rounded-full bg-cyan-500/[0.07] blur-[150px]" />

          <div className="absolute bottom-[-250px] left-[35%] h-[500px] w-[500px] rounded-full bg-pink-500/[0.035] blur-[150px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1400px] px-5 pb-20 pt-20 sm:px-8 lg:px-12 lg:pb-28 lg:pt-28">

          <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_.92fr] lg:gap-20">

            {/* HERO COPY */}

            <div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2"
              >
                <UserRound
                  size={12}
                  className="text-blue-400"
                />

                <span className="text-[9px] font-black uppercase tracking-[0.22em] text-blue-300">
                  About Hassan Iqbal
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="max-w-5xl text-[clamp(3rem,7vw,6.5rem)] font-black leading-[0.88] tracking-[-0.07em]"
              >
                Amazon expertise
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-cyan-400 bg-clip-text text-transparent">
                  strengthened by data.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-8 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg"
              >
                I&apos;m Hassan Iqbal, an Amazon and e-commerce professional
                focused on marketplace operations, listings, PPC, product
                research, FBA, catalog management, and performance-oriented
                execution.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="mt-5 max-w-3xl text-sm leading-7 text-slate-500 sm:text-base"
              >
                My Data Science background adds another layer to how I
                approach research, analytics, machine learning, AI, and
                business decisions — helping connect marketplace execution
                with a more analytical way of thinking.
              </motion.p>

              <div className="mt-8 flex flex-wrap gap-2">
                <span className="rounded-full border border-orange-400/20 bg-orange-400/[0.07] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-orange-300">
                  4+ Years Amazon Experience
                </span>

                <span className="rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-blue-300">
                  E-commerce
                </span>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-cyan-300">
                  Data Science
                </span>

                <span className="rounded-full border border-pink-400/20 bg-pink-400/[0.06] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-pink-300">
                  AI & Analytics
                </span>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">

                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-black text-white shadow-[0_15px_40px_rgba(37,99,235,.22)] transition hover:-translate-y-1 hover:bg-blue-500"
                >
                  Explore My Services

                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-6 py-3.5 text-sm font-bold text-slate-200 transition hover:border-white/20 hover:bg-white/[0.07]"
                >
                  Start a Conversation

                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>

              </div>

            </div>

            {/* PROFILE PANEL */}

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >

              <div className="relative rounded-[2rem] border border-white/[0.09] bg-white/[0.025] p-4 shadow-[0_30px_80px_rgba(0,0,0,.25)] backdrop-blur-xl sm:p-5">

                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-500/10 blur-[90px]" />

                <div className="relative overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[#0b1421]">

                  <div className="relative h-[270px] overflow-hidden">

                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-cyan-500/10" />

                    <div className="absolute inset-0 flex items-center justify-center">

                      <div className="relative flex h-32 w-32 items-center justify-center rounded-[2rem] border border-blue-400/20 bg-blue-500/10 text-blue-300 shadow-[0_0_80px_rgba(37,99,235,.15)]">

                        <UserRound size={58} />

                      </div>

                    </div>

                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0b1421] via-[#0b1421]/70 to-transparent" />

                    <div className="absolute bottom-6 left-6">

                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-400">
                        Professional Profile
                      </p>

                      <h2 className="mt-2 text-2xl font-black tracking-[-0.04em] text-white">
                        Hassan Iqbal
                      </h2>

                      <p className="mt-1 text-xs text-slate-500">
                        Amazon Brand Manager · E-commerce Professional
                      </p>

                    </div>

                  </div>

                  <div className="grid gap-2 p-4">

                    <ProfileStat
                      icon={TrendingUp}
                      label="Experience"
                      value="4+ Years"
                    />

                    <ProfileStat
                      icon={Store}
                      label="Primary Focus"
                      value="Amazon & E-commerce"
                    />

                    <ProfileStat
                      icon={Database}
                      label="Supporting Strength"
                      value="Data & Analytics"
                    />

                    <ProfileStat
                      icon={Sparkles}
                      label="Approach"
                      value="Research → Execute → Optimize"
                    />

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>
      </section>

      {/* ==================================================================
          POSITIONING
      ================================================================== */}

      <section className="relative bg-[#080d15]">

        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">

            <div>

              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
                The professional behind the work
              </p>

              <h2 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.055em] sm:text-5xl">
                More than task
                <span className="block text-cyan-400">
                  execution.
                </span>
              </h2>

              <div className="mt-7 flex items-center gap-3">

                <div className="h-px w-12 bg-cyan-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-600">
                  Amazon · Data · AI
                </span>

              </div>

            </div>

            <div className="space-y-6 text-sm leading-8 text-slate-400 sm:text-base">

              <p>
                My professional experience has developed around the practical
                side of Amazon and e-commerce: managing marketplace workflows,
                improving product listings, supporting advertising operations,
                researching product opportunities, monitoring inventory, and
                maintaining accurate catalog information.
              </p>

              <p>
                I approach Amazon work with a combination of operational
                discipline and analytical thinking. Before making a change, I
                want to understand the problem, the relevant data, and the
                expected outcome. After implementation, the goal is to review
                the available signals and identify what should happen next.
              </p>

              <p>
                Alongside e-commerce, my Data Science background has strengthened
                my ability to work with structured data, analytics, machine
                learning, and AI-oriented workflows. I use that technical
                perspective as a supporting advantage rather than replacing
                the core Amazon expertise.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================================
          WORKING PRINCIPLES
      ================================================================== */}

      <section className="border-y border-white/[0.07] bg-[#060a11]">

        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

          <div className="mb-14 max-w-3xl">

            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
              How I work
            </p>

            <h2 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.055em] sm:text-5xl">
              Four principles behind
              <span className="block text-blue-400">
                the work.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500">
              A professional workflow built around research, structure,
              execution, and continuous performance awareness.
            </p>

          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {valueCards.map((card, index) => (
              <ValueCard
                key={card.title}
                card={card}
                index={index}
              />
            ))}

          </div>

        </div>

      </section>

      {/* ==================================================================
          PROFESSIONAL JOURNEY
      ================================================================== */}

      <section className="bg-[#080d15]">

        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="mb-14 max-w-3xl">

            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-400">
              Professional journey
            </p>

            <h2 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.055em] sm:text-5xl">
              From marketplace execution
              <span className="block text-orange-400">
                to analytical thinking.
              </span>
            </h2>

            <p className="mt-6 text-base leading-7 text-slate-500">
              The combination of these experiences shapes how I approach
              modern e-commerce work.
            </p>

          </div>

          <div className="relative">

            <div className="absolute bottom-8 left-6 top-8 hidden w-px bg-gradient-to-b from-orange-400/40 via-blue-400/20 to-transparent sm:block" />

            <div className="space-y-5">

              {journeyItems.map((item) => (
                <JourneyItem
                  key={item.number}
                  item={item}
                />
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================================
          CAPABILITY MATRIX
      ================================================================== */}

      <section className="border-y border-white/[0.07] bg-[#060a11]">

        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center">

            <div>

              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
                Capability overview
              </p>

              <h2 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.055em] sm:text-5xl">
                One professional,
                <span className="block text-cyan-400">
                  multiple capabilities.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-500">
                My primary specialization is Amazon and e-commerce. These
                capabilities represent the areas where I can support
                marketplace businesses.
              </p>

              <Link
                href="/skills"
                className="group mt-8 inline-flex items-center gap-2 rounded-xl border border-white/[0.10] bg-white/[0.035] px-6 py-3.5 text-sm font-bold text-white transition hover:border-cyan-400/20 hover:bg-white/[0.07]"
              >
                Explore Skills

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>

            <div className="grid gap-3 sm:grid-cols-2">

              {capabilityPoints.map((point, index) => (

                <motion.div
                  key={point}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{
                    once: true,
                    amount: 0.1,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(index * 0.05, 0.25),
                  }}
                  className="group flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-4 py-4 transition duration-300 hover:border-cyan-400/20 hover:bg-white/[0.05]"
                >

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.06] text-cyan-300">
                    <CheckCircle2 size={14} />
                  </div>

                  <span className="text-xs font-bold text-slate-300 transition group-hover:text-white">
                    {point}
                  </span>

                </motion.div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================================
          PROFESSIONAL STANDARD
      ================================================================== */}

      <section className="bg-[#080d15]">

        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0b1421] p-7 sm:p-10 lg:p-14">

            <div className="absolute right-[-100px] top-[-100px] h-60 w-60 rounded-full bg-emerald-400/5 blur-[90px]" />

            <div className="relative grid gap-10 lg:grid-cols-[auto_1fr]">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300">
                <ShieldCheck size={23} />
              </div>

              <div>

                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-emerald-400">
                  Professional standard
                </p>

                <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
                  Professional work starts with
                  <span className="text-emerald-300">
                    {" "}
                    trust.
                  </span>
                </h2>

                <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">
                  I believe client relationships should be based on clear
                  communication, responsible execution, confidentiality,
                  accurate reporting, and evidence rather than exaggerated
                  claims.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">

                  {[
                    "Clear communication",
                    "Responsible execution",
                    "Confidentiality awareness",
                    "Evidence-based reporting",
                  ].map((item) => (

                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3"
                    >

                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-emerald-400"
                      />

                      <span className="text-xs font-semibold text-slate-300">
                        {item}
                      </span>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================================
          CTA
      ================================================================== */}

      <section className="relative overflow-hidden border-t border-white/[0.07] bg-[#060a11]">

        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/[0.12] via-transparent to-pink-500/[0.05]" />

        <div className="relative mx-auto max-w-[1000px] px-5 py-24 text-center sm:px-8 lg:py-32">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
            <Sparkles size={22} />
          </div>

          <p className="mt-7 text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
            Let&apos;s work together
          </p>

          <h2 className="mt-4 text-4xl font-black leading-[0.92] tracking-[-0.055em] sm:text-6xl">
            Have an Amazon challenge?
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Let&apos;s discuss it.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400">
            Tell me about your marketplace, product, campaign, or operational
            challenge and we can discuss the right way forward.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">

            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-sm font-black text-white shadow-[0_15px_45px_rgba(37,99,235,.25)] transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Let&apos;s Work Together

              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <Link
              href="/case-studies"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.10] bg-white/[0.035] px-7 py-4 text-sm font-bold text-white transition hover:border-white/20 hover:bg-white/[0.07]"
            >
              View My Work

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

/* ==========================================================================
   PROFILE STAT
========================================================================== */

function ProfileStat({
  icon: Icon,
  label,
  value,
}: ProfileStatProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3">

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300">
        <Icon size={14} />
      </div>

      <div className="min-w-0 flex-1">

        <p className="text-[8px] font-black uppercase tracking-[0.15em] text-slate-600">
          {label}
        </p>

        <p className="mt-0.5 truncate text-xs font-bold text-slate-300">
          {value}
        </p>

      </div>

    </div>
  );
}

/* ==========================================================================
   VALUE CARD
========================================================================== */

function ValueCard({
  card,
  index,
}: {
  card: ValueCardProps;
  index: number;
}) {
  const Icon = card.icon;
  const colors = accentClasses[card.accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.2),
      }}
      className={`group relative overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-white/[0.025] p-7 transition duration-300 ${colors.border} hover:bg-white/[0.04] sm:p-8`}
    >

      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full ${colors.glow} opacity-0 blur-[70px] transition duration-500 group-hover:opacity-100`}
      />

      <div className="relative">

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl border ${colors.icon}`}
        >
          <Icon size={21} />
        </div>

        <h3 className="mt-7 text-xl font-black tracking-[-0.03em] text-white">
          {card.title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-slate-400">
          {card.description}
        </p>

        <div className="mt-6 flex items-center gap-2">

          <span
            className={`h-1.5 w-1.5 rounded-full ${colors.text.replace(
              "text-",
              "bg-"
            )}`}
          />

          <span className="text-[8px] font-black uppercase tracking-[0.18em] text-slate-600">
            Professional principle
          </span>

        </div>

      </div>

    </motion.article>
  );
}

/* ==========================================================================
   JOURNEY ITEM
========================================================================== */

function JourneyItem({
  item,
}: {
  item: JourneyItemProps;
}) {
  const colors = accentClasses[item.accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.45,
      }}
      className="relative sm:pl-20"
    >

      <div
        className={`absolute left-0 top-7 z-10 hidden h-12 w-12 items-center justify-center rounded-xl border ${colors.icon} bg-[#080d15] sm:flex`}
      >
        <span className="text-[10px] font-black">
          {item.number}
        </span>
      </div>

      <div className="group relative overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-white/[0.025] p-7 transition duration-300 hover:border-white/[0.15] hover:bg-white/[0.04] sm:p-8">

        <div
          className={`pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full ${colors.glow} opacity-0 blur-[80px] transition duration-500 group-hover:opacity-100`}
        />

        <div className="relative">

          <div className="flex items-center gap-3 sm:hidden">

            <span className={`text-[10px] font-black tracking-[0.15em] ${colors.text}`}>
              {item.number}
            </span>

          </div>

          <div className="flex items-start justify-between gap-5">

            <div>

              <p className={`text-[8px] font-black uppercase tracking-[0.18em] ${colors.text}`}>
                Stage {item.number}
              </p>

              <h3 className="mt-2 text-xl font-black tracking-[-0.03em] text-white">
                {item.title}
              </h3>

            </div>

            <Layers3
              size={19}
              className="mt-1 hidden shrink-0 text-slate-700 sm:block"
            />

          </div>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">
            {item.description}
          </p>

        </div>

      </div>

    </motion.article>
  );
}