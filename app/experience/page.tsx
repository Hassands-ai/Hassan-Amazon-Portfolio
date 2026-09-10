"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  Layers3,
  Megaphone,
  PackageCheck,
  Search,
  ShoppingCart,
  Store,
  Target,
  TrendingUp,
  Workflow,
} from "lucide-react";

const experienceAreas = [
  {
    icon: ShoppingCart,
    title: "Amazon Marketplace Management",
    description:
      "Hands-on experience supporting Amazon marketplace operations across listings, catalog workflows, product research, advertising, inventory, and FBA activities.",
    accent: "orange",
    items: [
      "Seller Central operations",
      "Listing management",
      "Catalog workflows",
      "FBA operations",
      "Inventory coordination",
    ],
  },
  {
    icon: Megaphone,
    title: "Amazon PPC",
    description:
      "Experience working with Amazon advertising workflows including campaign organization, keyword targeting, search-term analysis, bid management, and performance monitoring.",
    accent: "blue",
    items: [
      "Campaign organization",
      "Keyword targeting",
      "Search-term analysis",
      "Bid optimization",
      "PPC monitoring",
    ],
  },
  {
    icon: Search,
    title: "Product Research & Hunting",
    description:
      "Structured product research focused on identifying opportunities, understanding competition, evaluating demand signals, and supporting sourcing decisions.",
    accent: "cyan",
    items: [
      "Product hunting",
      "Market research",
      "Competitor analysis",
      "Keyword research",
      "Opportunity validation",
    ],
  },
  {
    icon: FileSpreadsheet,
    title: "Catalog & Flat Files",
    description:
      "Experience handling structured Amazon product data, bulk updates, variations, catalog maintenance, and spreadsheet-based marketplace workflows.",
    accent: "pink",
    items: [
      "Flat-file management",
      "Bulk updates",
      "Variation management",
      "Catalog maintenance",
      "Product data",
    ],
  },
];

const platforms = [
  "Amazon",
  "eBay",
  "Walmart",
  "Temu",
];

const workflow = [
  {
    number: "01",
    title: "Research",
    icon: Search,
    text: "Understand the product, market, competitors, keywords, and opportunity.",
    accent: "orange",
  },
  {
    number: "02",
    title: "Build",
    icon: Layers3,
    text: "Structure listings, campaigns, catalog data, and operational workflows.",
    accent: "blue",
  },
  {
    number: "03",
    title: "Manage",
    icon: Workflow,
    text: "Maintain marketplace activities, inventory, advertising, and catalog operations.",
    accent: "cyan",
  },
  {
    number: "04",
    title: "Optimize",
    icon: TrendingUp,
    text: "Review relevant signals and identify practical improvements.",
    accent: "pink",
  },
];

const accentStyles: Record<
  string,
  {
    color: string;
    bg: string;
    border: string;
    soft: string;
  }
> = {
  orange: {
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-400/20",
    soft: "bg-orange-500/[0.05]",
  },
  blue: {
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-400/20",
    soft: "bg-blue-500/[0.05]",
  },
  cyan: {
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-400/20",
    soft: "bg-cyan-500/[0.05]",
  },
  pink: {
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-400/20",
    soft: "bg-pink-500/[0.05]",
  },
};

export default function ExperiencePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060a11] text-white">

      {/* ============================================================
          HERO
      ============================================================ */}

      <section className="relative overflow-hidden border-b border-white/[0.07]">

        <div className="pointer-events-none absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full bg-orange-600/[0.09] blur-[140px]" />

        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-blue-600/[0.09] blur-[140px]" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="relative mx-auto max-w-[1250px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="grid gap-12 lg:grid-cols-[1fr_.72fr] lg:items-center">

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/[0.08] px-4 py-2">

                <Award
                  size={12}
                  className="text-orange-400"
                />

                <span className="text-[9px] font-black uppercase tracking-[0.22em] text-orange-300">
                  Professional Experience
                </span>

              </div>

              <h1 className="mt-7 text-[clamp(3rem,7vw,6.3rem)] font-black leading-[0.87] tracking-[-0.07em]">

                4+ years of

                <span className="block bg-gradient-to-r from-orange-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Amazon experience.
                </span>

              </h1>

              <p className="mt-8 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
                Practical experience across Amazon marketplace operations,
                listings, PPC, product research, catalog management,
                inventory, FBA workflows, and e-commerce support.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">

                <span className="rounded-full border border-orange-400/20 bg-orange-500/[0.07] px-3 py-2 text-[9px] font-black uppercase tracking-wider text-orange-300">
                  4+ Years
                </span>

                <span className="rounded-full border border-blue-400/20 bg-blue-500/[0.07] px-3 py-2 text-[9px] font-black uppercase tracking-wider text-blue-300">
                  Amazon
                </span>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-500/[0.07] px-3 py-2 text-[9px] font-black uppercase tracking-wider text-cyan-300">
                  E-commerce
                </span>

                <span className="rounded-full border border-pink-400/20 bg-pink-500/[0.07] px-3 py-2 text-[9px] font-black uppercase tracking-wider text-pink-300">
                  Data Science
                </span>

              </div>

            </div>

            {/* EXPERIENCE SUMMARY CARD */}

            <div className="rounded-[2rem] border border-white/[0.08] bg-[#0b111a] p-6 shadow-[0_30px_80px_rgba(0,0,0,.25)] sm:p-8">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-[8px] font-black uppercase tracking-[0.2em] text-blue-400">
                    Experience profile
                  </p>

                  <p className="mt-1 text-sm font-black text-white">
                    Amazon & E-commerce
                  </p>

                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                  <Award size={18} />
                </div>

              </div>

              <div className="mt-7 space-y-3">

                {[
                  ["Experience", "4+ Years", "orange"],
                  ["Primary Area", "Amazon", "blue"],
                  ["Marketplace", "E-commerce", "cyan"],
                  ["Technical Edge", "Data & AI", "pink"],
                ].map(([label, value, accent]) => {

                  const colors = accentStyles[accent];

                  return (
                    <div
                      key={label}
                      className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"
                    >

                      <span className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-600">
                        {label}
                      </span>

                      <span className={`text-xs font-black ${colors.color}`}>
                        {value}
                      </span>

                    </div>
                  );
                })}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ============================================================
          EXPERIENCE OVERVIEW
      ============================================================ */}

      <section className="bg-[#080d15]">

        <div className="mx-auto max-w-[1250px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="mb-14 max-w-3xl">

            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
              Experience overview
            </p>

            <h2 className="mt-5 text-4xl font-black leading-[0.92] tracking-[-0.055em] sm:text-5xl">
              Hands-on experience
              <span className="block text-blue-400">
                across the workflow.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-500 sm:text-base">
              My experience covers both strategic and operational sides of
              marketplace management, from research and listing creation to
              advertising and ongoing catalog operations.
            </p>

          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {experienceAreas.map((area) => {

              const Icon = area.icon;
              const colors = accentStyles[area.accent];

              return (
                <article
                  key={area.title}
                  className={`group rounded-[1.7rem] border border-white/[0.08] bg-white/[0.025] p-7 transition duration-500 hover:-translate-y-1 ${colors.border} sm:p-8`}
                >

                  <div className="flex items-start justify-between">

                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${colors.border} ${colors.bg} ${colors.color}`}
                    >
                      <Icon size={21} />
                    </div>

                    <span className={`text-[8px] font-black uppercase tracking-[0.18em] ${colors.color}`}>
                      Experience Area
                    </span>

                  </div>

                  <h3 className="mt-7 text-2xl font-black tracking-[-0.035em] text-white">
                    {area.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {area.description}
                  </p>

                  <div className="mt-7 grid gap-2 sm:grid-cols-2">

                    {area.items.map((item) => (

                      <div
                        key={item}
                        className={`flex items-center gap-2 rounded-xl ${colors.soft} px-3 py-3`}
                      >

                        <CheckCircle2
                          size={12}
                          className={`shrink-0 ${colors.color}`}
                        />

                        <span className="text-[10px] font-semibold text-slate-400">
                          {item}
                        </span>

                      </div>

                    ))}

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ============================================================
          E-COMMERCE PLATFORMS
      ============================================================ */}

      <section className="border-y border-white/[0.07] bg-[#060a11]">

        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-24">

          <div className="text-center">

            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
              Marketplace exposure
            </p>

            <h2 className="mt-5 text-4xl font-black leading-[0.92] tracking-[-0.055em] sm:text-5xl">
              Experience beyond
              <span className="block text-cyan-400">
                a single marketplace.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-500">
              In addition to Amazon-focused work, I have worked with other
              e-commerce platforms and marketplace workflows.
            </p>

          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">

            {platforms.map((platform, index) => (

              <div
                key={platform}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 text-center transition hover:border-cyan-400/20 hover:bg-white/[0.04]"
              >

                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">

                  <Store size={18} />

                </div>

                <p className="mt-4 text-sm font-black text-white">
                  {platform}
                </p>

                <p className="mt-1 text-[8px] font-black uppercase tracking-[0.15em] text-slate-700">
                  Platform {String(index + 1).padStart(2, "0")}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ============================================================
          WORKFLOW EXPERIENCE
      ============================================================ */}

      <section className="bg-[#080d15]">

        <div className="mx-auto max-w-[1250px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">

            <div>

              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-400">
                How experience translates into work
              </p>

              <h2 className="mt-5 text-4xl font-black leading-[0.92] tracking-[-0.055em] sm:text-5xl">
                Experience becomes
                <span className="block text-orange-400">
                  a repeatable workflow.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-slate-500">
                Years of marketplace exposure are useful when they can be
                translated into organized processes and practical execution.
              </p>

              <Link
                href="/process"
                className="group mt-8 inline-flex items-center gap-2 rounded-xl border border-orange-400/20 bg-orange-500/[0.06] px-5 py-3 text-xs font-black text-orange-300 transition hover:bg-orange-500/[0.10]"
              >
                View My Process

                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>

            <div className="grid gap-3 sm:grid-cols-2">

              {workflow.map((item) => {

                const Icon = item.icon;
                const colors = accentStyles[item.accent];

                return (
                  <div
                    key={item.number}
                    className={`rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 ${colors.border}`}
                  >

                    <div className="flex items-center justify-between">

                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors.bg} ${colors.color}`}
                      >
                        <Icon size={17} />
                      </div>

                      <span className={`text-[8px] font-black ${colors.color}`}>
                        {item.number}
                      </span>

                    </div>

                    <h3 className="mt-5 text-sm font-black text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-slate-600">
                      {item.text}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </section>

      {/* ============================================================
          TECHNICAL ADVANTAGE
      ============================================================ */}

      <section className="border-y border-white/[0.07] bg-[#060a11]">

        <div className="mx-auto max-w-[1150px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0b111a] p-7 sm:p-10 lg:p-14">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/[0.07] blur-[90px]" />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">

              <div>

                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
                  Technical advantage
                </p>

                <h2 className="mt-4 max-w-3xl text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl">
                  Amazon experience supported by Data Science.
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500">
                  Alongside e-commerce experience, I am pursuing an MS in Data
                  Science. This supports my ability to work with data,
                  analytics, machine learning, research, and AI-oriented
                  workflows.
                </p>

              </div>

              <div className="grid grid-cols-2 gap-3">

                <div className="rounded-2xl border border-orange-400/15 bg-orange-500/[0.05] p-5 text-center">

                  <ShoppingCart
                    size={20}
                    className="mx-auto text-orange-400"
                  />

                  <p className="mt-3 text-[8px] font-black uppercase tracking-[0.16em] text-orange-300">
                    Core
                  </p>

                  <p className="mt-1 text-xs font-black text-white">
                    Amazon
                  </p>

                </div>

                <div className="rounded-2xl border border-cyan-400/15 bg-cyan-500/[0.05] p-5 text-center">

                  <Database
                    size={20}
                    className="mx-auto text-cyan-400"
                  />

                  <p className="mt-3 text-[8px] font-black uppercase tracking-[0.16em] text-cyan-300">
                    Supporting
                  </p>

                  <p className="mt-1 text-xs font-black text-white">
                    Data Science
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ============================================================
          CTA
      ============================================================ */}

      <section className="bg-[#060a11]">

        <div className="mx-auto max-w-[1250px] px-5 pb-16 sm:px-8 lg:pb-24">

          <div className="relative overflow-hidden rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-7 py-12 shadow-[0_30px_80px_rgba(37,99,235,.18)] sm:px-10 lg:px-14 lg:py-16">

            <div className="absolute right-[-120px] top-[-150px] h-[400px] w-[400px] rounded-full bg-cyan-400/15 blur-[100px]" />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">

              <div>

                <p className="text-[9px] font-black uppercase tracking-[0.22em] text-blue-100">
                  Work with experience
                </p>

                <h2 className="mt-4 max-w-3xl text-3xl font-black leading-[0.95] tracking-[-0.055em] text-white sm:text-5xl">
                  Looking for reliable Amazon support?
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100/70">
                  Let&apos;s discuss your marketplace, current challenges, and
                  the areas where you need support.
                </p>

              </div>

              <Link
                href="/contact"
                className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-black text-blue-700 transition hover:-translate-y-1 hover:bg-slate-100"
              >
                Start a Conversation

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}