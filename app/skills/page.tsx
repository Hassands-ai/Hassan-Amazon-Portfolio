"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  BrainCircuit,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  Megaphone,
  PackageCheck,
  Search,
  Settings2,
  ShoppingCart,
  Store,
  Target,
  TrendingUp,
  Workflow,
} from "lucide-react";

const skillGroups = [
  {
    category: "Amazon Marketplace",
    icon: ShoppingCart,
    accent: "orange",
    description:
      "Core marketplace capabilities developed through practical Amazon and e-commerce work.",
    skills: [
      "Amazon Seller Central",
      "Amazon Listing Management",
      "Amazon SEO",
      "Product Research",
      "Competitor Research",
      "FBA Operations",
      "Inventory Management",
      "Catalog Management",
    ],
  },
  {
    category: "Amazon PPC",
    icon: Megaphone,
    accent: "blue",
    description:
      "Advertising workflow support covering campaign structure, targeting, analysis, and optimization.",
    skills: [
      "Sponsored Products",
      "Campaign Structure",
      "Keyword Targeting",
      "Search-Term Analysis",
      "Bid Optimization",
      "Budget Monitoring",
      "PPC Research",
      "Performance Tracking",
    ],
  },
  {
    category: "Catalog & Content",
    icon: FileSpreadsheet,
    accent: "pink",
    description:
      "Structured product data, listing content, bulk updates, and brand presentation support.",
    skills: [
      "Flat Files",
      "Bulk Catalog Updates",
      "Variation Management",
      "Product Data",
      "Listing Content",
      "Backend Keywords",
      "A+ Content Support",
      "Storefront Support",
    ],
  },
  {
    category: "Data & Analytics",
    icon: BarChart3,
    accent: "cyan",
    description:
      "Analytical capabilities that complement marketplace execution and support data-aware decisions.",
    skills: [
      "Data Analysis",
      "Python",
      "Pandas",
      "Machine Learning",
      "Data Visualization",
      "Performance Analysis",
      "Research Workflows",
      "AI Concepts",
    ],
  },
];

const tools = [
  {
    name: "Amazon Seller Central",
    icon: Store,
    category: "Marketplace",
  },
  {
    name: "Helium 10",
    icon: Search,
    category: "Research",
  },
  {
    name: "Adtomic",
    icon: Megaphone,
    category: "PPC",
  },
  {
    name: "Excel",
    icon: FileSpreadsheet,
    category: "Operations",
  },
  {
    name: "Python",
    icon: Database,
    category: "Data",
  },
  {
    name: "Pandas",
    icon: BarChart3,
    category: "Analytics",
  },
  {
    name: "Power BI",
    icon: TrendingUp,
    category: "Visualization",
  },
  {
    name: "Git / GitHub",
    icon: Workflow,
    category: "Development",
  },
];

const workingCapabilities = [
  "Product hunting & validation",
  "Keyword and competitor research",
  "Amazon listing optimization",
  "PPC campaign management",
  "FBA shipment planning",
  "Inventory monitoring",
  "Flat-file operations",
  "Catalog & variation management",
  "A+ Content coordination",
  "Storefront support",
  "Performance reporting",
  "Data-driven research",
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

export default function SkillsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060a11] text-white">

      {/* ============================================================
          HERO
      ============================================================ */}

      <section className="relative overflow-hidden border-b border-white/[0.07]">

        <div className="pointer-events-none absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-600/[0.10] blur-[140px]" />

        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.07] blur-[140px]" />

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

          <div className="grid gap-12 lg:grid-cols-[1fr_.7fr] lg:items-center">

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/[0.08] px-4 py-2">

                <Settings2
                  size={12}
                  className="text-cyan-400"
                />

                <span className="text-[9px] font-black uppercase tracking-[0.22em] text-cyan-300">
                  Skills & Expertise
                </span>

              </div>

              <h1 className="mt-7 text-[clamp(3rem,7vw,6.3rem)] font-black leading-[0.87] tracking-[-0.07em]">

                Skills built around

                <span className="block bg-gradient-to-r from-orange-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Amazon execution.
                </span>

              </h1>

              <p className="mt-8 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
                A combination of hands-on Amazon marketplace capabilities,
                operational knowledge, advertising experience, and a growing
                technical foundation in Data Science and AI.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">

                {[
                  "Amazon",
                  "E-commerce",
                  "PPC",
                  "SEO",
                  "Analytics",
                  "Data Science",
                  "AI",
                ].map((item) => (

                  <span
                    key={item}
                    className="rounded-full border border-white/[0.09] bg-white/[0.035] px-3 py-2 text-[9px] font-bold text-slate-400"
                  >
                    {item}
                  </span>

                ))}

              </div>

            </div>

            {/* SKILL VISUAL */}

            <div className="rounded-[2rem] border border-white/[0.08] bg-[#0b111a] p-6 shadow-[0_30px_80px_rgba(0,0,0,.25)] sm:p-8">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-[8px] font-black uppercase tracking-[0.2em] text-blue-400">
                    Capability Map
                  </p>

                  <p className="mt-1 text-sm font-black text-white">
                    Amazon + Data
                  </p>

                </div>

                <BrainCircuit
                  size={20}
                  className="text-cyan-400"
                />

              </div>

              <div className="mt-8 space-y-4">

                {[
                  {
                    title: "Amazon Operations",
                    value: "Core",
                    width: "92%",
                    color: "bg-orange-400",
                  },
                  {
                    title: "Listing & SEO",
                    value: "Core",
                    width: "88%",
                    color: "bg-blue-400",
                  },
                  {
                    title: "PPC",
                    value: "Core",
                    width: "84%",
                    color: "bg-cyan-400",
                  },
                  {
                    title: "Data & Analytics",
                    value: "Supporting",
                    width: "68%",
                    color: "bg-pink-400",
                  },
                ].map((item) => (

                  <div key={item.title}>

                    <div className="flex items-center justify-between">

                      <span className="text-[10px] font-bold text-slate-400">
                        {item.title}
                      </span>

                      <span className="text-[8px] font-black uppercase tracking-wider text-slate-600">
                        {item.value}
                      </span>

                    </div>

                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">

                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{
                          width: item.width,
                        }}
                      />

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ============================================================
          CORE SKILL GROUPS
      ============================================================ */}

      <section className="bg-[#080d15]">

        <div className="mx-auto max-w-[1250px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="mb-14 max-w-3xl">

            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-400">
              Core expertise
            </p>

            <h2 className="mt-5 text-4xl font-black leading-[0.92] tracking-[-0.055em] sm:text-5xl">
              Capabilities organized
              <span className="block text-orange-400">
                around real workflows.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-500 sm:text-base">
              Instead of listing random software and buzzwords, these skills
              are grouped according to the Amazon and analytical workflows they
              support.
            </p>

          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {skillGroups.map((group) => {

              const Icon = group.icon;
              const colors = accentStyles[group.accent];

              return (
                <article
                  key={group.category}
                  className={`group relative overflow-hidden rounded-[1.7rem] border border-white/[0.08] bg-white/[0.025] p-7 transition duration-500 hover:-translate-y-1 ${colors.border} sm:p-8`}
                >

                  <div className="relative">

                    <div className="flex items-start justify-between">

                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border ${colors.border} ${colors.bg} ${colors.color}`}
                      >
                        <Icon size={21} />
                      </div>

                      <span
                        className={`text-[8px] font-black uppercase tracking-[0.18em] ${colors.color}`}
                      >
                        Expertise
                      </span>

                    </div>

                    <h3 className="mt-7 text-2xl font-black tracking-[-0.035em] text-white">
                      {group.category}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-500">
                      {group.description}
                    </p>

                    <div className="mt-7 grid gap-2 sm:grid-cols-2">

                      {group.skills.map((skill) => (

                        <div
                          key={skill}
                          className={`flex items-center gap-2 rounded-xl ${colors.soft} px-3 py-3`}
                        >

                          <CheckCircle2
                            size={12}
                            className={`shrink-0 ${colors.color}`}
                          />

                          <span className="text-[10px] font-semibold text-slate-400">
                            {skill}
                          </span>

                        </div>

                      ))}

                    </div>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ============================================================
          WORKING CAPABILITIES
      ============================================================ */}

      <section className="border-y border-white/[0.07] bg-[#060a11]">

        <div className="mx-auto max-w-[1250px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="grid gap-14 lg:grid-cols-[.75fr_1.25fr] lg:items-center">

            <div>

              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
                Working capabilities
              </p>

              <h2 className="mt-5 text-4xl font-black leading-[0.92] tracking-[-0.055em] sm:text-5xl">
                What I can
                <span className="block text-blue-400">
                  work on.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-slate-500">
                These are practical areas where I can contribute to an Amazon
                marketplace workflow.
              </p>

              <Link
                href="/services"
                className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-xs font-black text-white transition hover:-translate-y-1 hover:bg-blue-500"
              >
                View Services

                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>

            <div className="grid gap-3 sm:grid-cols-2">

              {workingCapabilities.map((skill, index) => (

                <div
                  key={skill}
                  className="group flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-4 py-4 transition hover:border-blue-400/20 hover:bg-white/[0.04]"
                >

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-[8px] font-black text-blue-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-xs font-bold text-slate-400 transition group-hover:text-white">
                    {skill}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* ============================================================
          TOOLS
      ============================================================ */}

      <section className="bg-[#080d15]">

        <div className="mx-auto max-w-[1250px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="mb-14">

            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
              Tools & platforms
            </p>

            <h2 className="mt-5 text-4xl font-black leading-[0.92] tracking-[-0.055em] sm:text-5xl">
              Tools that support
              <span className="block text-cyan-400">
                the workflow.
              </span>
            </h2>

          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

            {tools.map((tool) => {

              const Icon = tool.icon;

              return (
                <div
                  key={tool.name}
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-white/[0.04]"
                >

                  <div className="flex items-center justify-between">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.06] text-cyan-300">
                      <Icon size={17} />
                    </div>

                    <span className="text-[7px] font-black uppercase tracking-[0.16em] text-slate-700">
                      {tool.category}
                    </span>

                  </div>

                  <h3 className="mt-5 text-sm font-black text-white">
                    {tool.name}
                  </h3>

                  <p className="mt-2 text-[10px] leading-5 text-slate-600">
                    Supporting tool
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* ============================================================
          AMAZON + DATA ADVANTAGE
      ============================================================ */}

      <section className="border-y border-white/[0.07] bg-[#060a11]">

        <div className="mx-auto max-w-[1150px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0b111a] p-7 sm:p-10 lg:p-14">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/[0.07] blur-[90px]" />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">

              <div>

                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
                  The added advantage
                </p>

                <h2 className="mt-4 max-w-3xl text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl">
                  Amazon experience supported by a Data Science mindset.
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500">
                  My primary professional strength is Amazon and e-commerce.
                  My Data Science education adds supporting capabilities in
                  analytics, machine learning, research, and AI.
                </p>

              </div>

              <div className="grid grid-cols-2 gap-3">

                <div className="rounded-2xl border border-orange-400/15 bg-orange-500/[0.05] p-5 text-center">

                  <ShoppingCart
                    size={20}
                    className="mx-auto text-orange-400"
                  />

                  <p className="mt-3 text-[9px] font-black uppercase tracking-wider text-orange-300">
                    Core
                  </p>

                  <p className="mt-1 text-xs font-black text-white">
                    Amazon
                  </p>

                </div>

                <div className="rounded-2xl border border-cyan-400/15 bg-cyan-500/[0.05] p-5 text-center">

                  <BrainCircuit
                    size={20}
                    className="mx-auto text-cyan-400"
                  />

                  <p className="mt-3 text-[9px] font-black uppercase tracking-wider text-cyan-300">
                    Support
                  </p>

                  <p className="mt-1 text-xs font-black text-white">
                    Data & AI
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
                  Need Amazon support?
                </p>

                <h2 className="mt-4 max-w-3xl text-3xl font-black leading-[0.95] tracking-[-0.055em] sm:text-5xl">
                  Let&apos;s put the right skills to work for your brand.
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100/70">
                  Tell me what you need help with and we can define the right
                  scope of work.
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