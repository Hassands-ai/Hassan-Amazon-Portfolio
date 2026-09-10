"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  FileSpreadsheet,
  Layers3,
  Megaphone,
  PackageCheck,
  Search,
  ShoppingCart,
  Sparkles,
  Store,
  Target,
  TrendingUp,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

/* ==========================================================================
   TYPES
========================================================================== */

interface Service {
  number: string;
  icon: LucideIcon;
  title: string;
  category: string;
  description: string;
  outcomes: string[];
  accent: "blue" | "cyan" | "orange" | "indigo";
}

/* ==========================================================================
   SERVICE DATA
========================================================================== */

const services: Service[] = [
  {
    number: "01",
    icon: Store,
    title: "Amazon Account Management",
    category: "SELLER CENTRAL • OPERATIONS",
    description:
      "Structured support for day-to-day Amazon marketplace operations, keeping listings, catalog activity, inventory, and account workflows organized.",
    outcomes: [
      "Seller Central operations",
      "Catalog management",
      "Listing maintenance",
      "Inventory monitoring",
      "Operational coordination",
      "Marketplace support",
    ],
    accent: "blue",
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "Amazon Listing Optimization",
    category: "LISTINGS • SEO • CONVERSION",
    description:
      "Improve product presentation and marketplace relevance through structured listing research, keyword placement, content optimization, and customer-focused messaging.",
    outcomes: [
      "Title optimization",
      "Bullet-point optimization",
      "Product descriptions",
      "Backend search terms",
      "Keyword integration",
      "Listing audits",
    ],
    accent: "cyan",
  },
  {
    number: "03",
    icon: Megaphone,
    title: "Amazon PPC Management",
    category: "ADVERTISING • TARGETING • PERFORMANCE",
    description:
      "Organized PPC support focused on campaign structure, keyword targeting, search-term analysis, bid decisions, and performance monitoring.",
    outcomes: [
      "Campaign structure",
      "Keyword targeting",
      "Search-term analysis",
      "Negative keywords",
      "Bid optimization",
      "Performance review",
    ],
    accent: "orange",
  },
  {
    number: "04",
    icon: Search,
    title: "Product Research & Hunting",
    category: "RESEARCH • MARKET • OPPORTUNITY",
    description:
      "Research potential product opportunities using demand, competition, keywords, pricing, profitability, and marketplace signals.",
    outcomes: [
      "Product opportunity research",
      "Competitor analysis",
      "Keyword research",
      "Demand evaluation",
      "Competition assessment",
      "Profitability review",
    ],
    accent: "indigo",
  },
  {
    number: "05",
    icon: PackageCheck,
    title: "FBA & Inventory Operations",
    category: "FBA • INVENTORY • LOGISTICS",
    description:
      "Operational support for inventory workflows, shipment planning, stock monitoring, FBA processes, and marketplace readiness.",
    outcomes: [
      "Inventory monitoring",
      "FBA operations",
      "Shipment planning",
      "Restock planning",
      "Stock-level review",
      "Operational coordination",
    ],
    accent: "blue",
  },
  {
    number: "06",
    icon: FileSpreadsheet,
    title: "Catalog & Flat-File Management",
    category: "CATALOG • BULK UPDATES • DATA",
    description:
      "Structured Amazon catalog support for product data, bulk updates, variations, flat files, and marketplace catalog maintenance.",
    outcomes: [
      "Flat-file management",
      "Bulk catalog updates",
      "Variation management",
      "Product data updates",
      "Catalog cleanup",
      "Upload verification",
    ],
    accent: "cyan",
  },
  {
    number: "07",
    icon: BarChart3,
    title: "Amazon Analytics & Reporting",
    category: "DATA • KPIs • INSIGHTS",
    description:
      "Turn marketplace data into organized reports and useful business insights for monitoring performance and identifying areas that need attention.",
    outcomes: [
      "Performance reporting",
      "KPI monitoring",
      "Trend analysis",
      "Data organization",
      "Business reporting",
      "Actionable insights",
    ],
    accent: "orange",
  },
  {
    number: "08",
    icon: Target,
    title: "Amazon Brand Support",
    category: "BRAND • CONTENT • GROWTH",
    description:
      "Support for Amazon brands across storefront, A+ content, listing presentation, catalog organization, and marketplace execution.",
    outcomes: [
      "Brand Store support",
      "A+ content coordination",
      "Brand listing optimization",
      "Catalog organization",
      "Content planning",
      "Marketplace execution",
    ],
    accent: "indigo",
  },
];

/* ==========================================================================
   ACCENT STYLES
========================================================================== */

const accentStyles: Record<
  Service["accent"],
  {
    icon: string;
    text: string;
    border: string;
    glow: string;
    line: string;
  }
> = {
  blue: {
    icon: "border-blue-400/20 bg-blue-500/10 text-blue-300",
    text: "text-blue-400",
    border: "hover:border-blue-400/20",
    glow: "bg-blue-500/[0.07]",
    line: "from-blue-500/60",
  },

  cyan: {
    icon: "border-cyan-400/20 bg-cyan-400/10 text-cyan-300",
    text: "text-cyan-400",
    border: "hover:border-cyan-400/20",
    glow: "bg-cyan-400/[0.06]",
    line: "from-cyan-400/60",
  },

  orange: {
    icon: "border-orange-400/20 bg-orange-500/10 text-orange-300",
    text: "text-orange-300",
    border: "hover:border-orange-400/20",
    glow: "bg-orange-400/[0.06]",
    line: "from-orange-500/60",
  },

  indigo: {
    icon: "border-indigo-400/20 bg-indigo-500/10 text-indigo-300",
    text: "text-indigo-300",
    border: "hover:border-indigo-400/20",
    glow: "bg-indigo-400/[0.06]",
    line: "from-indigo-500/60",
  },
};

/* ==========================================================================
   MAIN PAGE
========================================================================== */

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070a11] text-white">
      {/* ================================================================
          HERO
      ================================================================= */}

      <section className="relative border-b border-white/[0.07]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute left-[-15%] top-[-20%] h-[620px] w-[620px] rounded-full bg-blue-600/[0.10] blur-[160px]" />

          <div className="absolute right-[-15%] top-[5%] h-[520px] w-[520px] rounded-full bg-cyan-400/[0.06] blur-[150px]" />

          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1320px] px-5 pb-20 pt-20 sm:px-8 lg:px-12 lg:pb-28 lg:pt-28">
          <div className="grid items-end gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
            <div>
              <motion.div
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                }}
                className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.07] px-4 py-2"
              >
                <Sparkles
                  size={12}
                  className="text-blue-400"
                />

                <span className="text-[9px] font-black uppercase tracking-[0.22em] text-blue-300">
                  Amazon Services
                </span>
              </motion.div>

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.05,
                }}
                className="max-w-5xl text-[clamp(3rem,7vw,6.2rem)] font-black leading-[0.91] tracking-[-0.065em]"
              >
                Amazon support built
                <span className="block text-blue-500">
                  around your goals.
                </span>
              </motion.h1>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                }}
                className="mt-8 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg"
              >
                Practical Amazon and e-commerce support across
                marketplace operations, listings, PPC, product research,
                FBA, catalog management, analytics, and brand support.
              </motion.p>

              <div className="mt-8 flex flex-wrap gap-2">
                <span className="rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-blue-300">
                  4+ Years Experience
                </span>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-cyan-300">
                  Amazon
                </span>

                <span className="rounded-full border border-orange-400/20 bg-orange-400/[0.07] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-orange-300">
                  E-commerce
                </span>

                <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-slate-400">
                  Data-driven
                </span>
              </div>
            </div>

            <motion.div
              initial={{
                opacity: 0,
                x: 25,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.15,
              }}
              className="rounded-[2rem] border border-white/[0.09] bg-white/[0.025] p-5 backdrop-blur-xl"
            >
              <div className="rounded-[1.5rem] border border-white/[0.08] bg-[#0b1421] p-7 sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300">
                  <Layers3 size={20} />
                </div>

                <p className="mt-6 text-[9px] font-black uppercase tracking-[0.2em] text-cyan-400">
                  Service framework
                </p>

                <h2 className="mt-2 text-2xl font-black tracking-[-0.035em] text-white">
                  Research → Execute → Optimize
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  The services are designed to support different stages
                  of the Amazon marketplace workflow rather than
                  treating every client problem the same way.
                </p>

                <div className="mt-7 grid gap-3">
                  <FrameworkRow
                    number="01"
                    title="Research"
                    description="Understand the market, product, keywords, and competition."
                  />

                  <FrameworkRow
                    number="02"
                    title="Execute"
                    description="Implement listings, campaigns, catalog, and operational workflows."
                  />

                  <FrameworkRow
                    number="03"
                    title="Optimize"
                    description="Review performance and identify the next improvement."
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SERVICES GRID
      ================================================================= */}

      <section className="bg-[#090d15]">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mb-14 max-w-3xl">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
              What I can help with
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] sm:text-5xl">
              Services designed for
              <span className="text-cyan-400">
                {" "}
                real Amazon workflows.
              </span>
            </h2>

            <p className="mt-6 text-base leading-7 text-slate-400">
              Choose the area that matches your current requirement.
              Services can also be combined when a project requires
              multiple areas of Amazon support.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service, index) => (
              <ServiceCard
                key={service.number}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          WHY THIS APPROACH
      ================================================================= */}

      <section className="border-y border-white/[0.07] bg-[#070a11]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-300">
                Why this approach
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] sm:text-5xl">
                Not just tasks.
                <span className="block text-orange-300">
                  A connected workflow.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-400">
                Amazon performance is influenced by multiple connected
                areas. Research affects listings, listings affect
                conversion, advertising generates performance data,
                and operations keep the marketplace running.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <ApproachCard
                icon={Search}
                number="01"
                title="Research first"
                description="Understand the opportunity and problem before deciding what should change."
              />

              <ApproachCard
                icon={Target}
                number="02"
                title="Execute clearly"
                description="Apply structured workflows to the specific Amazon task or business requirement."
              />

              <ApproachCard
                icon={BarChart3}
                number="03"
                title="Measure"
                description="Review relevant marketplace data and performance indicators after implementation."
              />

              <ApproachCard
                icon={TrendingUp}
                number="04"
                title="Improve"
                description="Use findings to prioritize the next practical optimization."
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          WHO THESE SERVICES ARE FOR
      ================================================================= */}

      <section className="bg-[#090d15]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="mb-12 max-w-3xl">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-300">
              Who I can support
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] sm:text-5xl">
              Support that can fit
              <span className="block text-indigo-300">
                different business stages.
              </span>
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <ClientType
              title="New & Growing Brands"
              description="For brands building their Amazon presence, improving product presentation, or establishing stronger marketplace workflows."
              points={[
                "Product research",
                "Listing setup",
                "Catalog organization",
                "Marketplace support",
              ]}
            />

            <ClientType
              title="Established Sellers"
              description="For existing sellers who need operational support, listing optimization, PPC assistance, research, or reporting."
              points={[
                "Seller Central support",
                "PPC workflows",
                "Listing optimization",
                "Inventory operations",
              ]}
            />

            <ClientType
              title="Agencies & Teams"
              description="For agencies and e-commerce teams that need reliable support for research, catalog, reporting, or execution tasks."
              points={[
                "White-label support",
                "Research assistance",
                "Catalog workflows",
                "Operational execution",
              ]}
            />
          </div>
        </div>
      </section>

      {/* ================================================================
          SERVICE PROCESS
      ================================================================= */}

      <section className="border-y border-white/[0.07] bg-[#070a11]">
        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="mb-14 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
              Working process
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] sm:text-5xl">
              Simple, structured,
              <span className="text-blue-400">
                {" "}
                professional.
              </span>
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <ProcessCard
              number="01"
              title="Discuss"
              description="Understand the requirement and business objective."
            />

            <ProcessCard
              number="02"
              title="Analyze"
              description="Review the relevant data, workflow, and available information."
            />

            <ProcessCard
              number="03"
              title="Execute"
              description="Complete the agreed Amazon task using a structured process."
            />

            <ProcessCard
              number="04"
              title="Report"
              description="Share relevant findings, outcomes, and next priorities."
            />
          </div>
        </div>
      </section>

      {/* ================================================================
          CTA
      ================================================================= */}

      <section className="relative overflow-hidden bg-[#090d15]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-blue-600/[0.12] via-transparent to-cyan-400/[0.06]"
        />

        <div className="relative mx-auto max-w-[1000px] px-5 py-24 text-center sm:px-8 lg:py-32">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
            <Sparkles size={22} />
          </div>

          <p className="mt-7 text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
            Start with your requirement
          </p>

          <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] sm:text-6xl">
            Need Amazon support?
            <span className="block text-blue-400">
              Let's discuss your project.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400">
            Tell me what you are trying to improve, manage, research,
            or build and we can identify the most relevant service.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-sm font-black text-white shadow-[0_15px_45px_rgba(37,99,235,.25)] transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Let's Work Together

              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <Link
              href="/case-studies"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.10] bg-white/[0.035] px-7 py-4 text-sm font-bold text-white transition hover:bg-white/[0.07]"
            >
              View Case Studies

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
   SERVICE CARD
========================================================================== */

function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const Icon = service.icon;
  const accent = accentStyles[service.accent];

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 24,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.3),
      }}
      className={`group relative overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-[#0b1421] p-7 transition duration-300 ${accent.border} sm:p-8`}
    >
      <div
        aria-hidden="true"
        className={`absolute right-[-70px] top-[-70px] h-52 w-52 rounded-full ${accent.glow} blur-[85px]`}
      />

      <div
        aria-hidden="true"
        className={`absolute left-0 top-0 h-1 w-40 bg-gradient-to-r ${accent.line} to-transparent`}
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-5">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl border ${accent.icon}`}
          >
            <Icon size={21} />
          </div>

          <span
            className={`text-xs font-black ${accent.text}`}
          >
            {service.number}
          </span>
        </div>

        <p className="mt-7 text-[9px] font-black uppercase tracking-[0.2em] text-slate-600">
          {service.category}
        </p>

        <h3 className="mt-2 text-2xl font-black tracking-[-0.035em] text-white">
          {service.title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-slate-400">
          {service.description}
        </p>

        <div className="mt-7 border-t border-white/[0.07] pt-6">
          <p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-600">
            Included areas
          </p>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {service.outcomes.map((outcome) => (
              <div
                key={outcome}
                className="flex items-start gap-2.5"
              >
                <CheckCircle2
                  size={13}
                  className={`mt-0.5 shrink-0 ${accent.text}`}
                />

                <span className="text-xs font-semibold leading-5 text-slate-400">
                  {outcome}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Link
          href="/contact"
          className={`group/link mt-7 inline-flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.16em] ${accent.text}`}
        >
          Discuss this service

          <ChevronRight
            size={13}
            className="transition-transform group-hover/link:translate-x-1"
          />
        </Link>
      </div>
    </motion.article>
  );
}

/* ==========================================================================
   FRAMEWORK ROW
========================================================================== */

function FrameworkRow({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/15 bg-cyan-400/[0.06] text-[9px] font-black text-cyan-300">
        {number}
      </div>

      <div>
        <h3 className="text-xs font-black text-white">
          {title}
        </h3>

        <p className="mt-1 text-[10px] leading-5 text-slate-600">
          {description}
        </p>
      </div>
    </div>
  );
}

/* ==========================================================================
   APPROACH CARD
========================================================================== */

function ApproachCard({
  icon: Icon,
  number,
  title,
  description,
}: {
  icon: LucideIcon;
  number: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 18,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.45,
      }}
      className="rounded-[1.4rem] border border-white/[0.08] bg-white/[0.025] p-6 transition duration-300 hover:border-orange-400/20 hover:bg-white/[0.04]"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-400/15 bg-orange-400/[0.06] text-orange-300">
          <Icon size={17} />
        </div>

        <span className="text-[9px] font-black tracking-[0.15em] text-orange-300">
          {number}
        </span>
      </div>

      <h3 className="mt-6 text-lg font-black text-white">
        {title}
      </h3>

      <p className="mt-3 text-xs leading-6 text-slate-500">
        {description}
      </p>
    </motion.div>
  );
}

/* ==========================================================================
   CLIENT TYPE
========================================================================== */

function ClientType({
  title,
  description,
  points,
}: {
  title: string;
  description: string;
  points: string[];
}) {
  return (
    <div className="rounded-[1.5rem] border border-white/[0.08] bg-white/[0.025] p-7">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/15 bg-indigo-400/[0.06] text-indigo-300">
        <Store size={18} />
      </div>

      <h3 className="mt-6 text-xl font-black tracking-[-0.025em] text-white">
        {title}
      </h3>

      <p className="mt-3 text-xs leading-6 text-slate-500">
        {description}
      </p>

      <div className="mt-6 space-y-2.5">
        {points.map((point) => (
          <div
            key={point}
            className="flex items-center gap-2.5"
          >
            <CheckCircle2
              size={13}
              className="shrink-0 text-indigo-300"
            />

            <span className="text-xs font-semibold text-slate-400">
              {point}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   PROCESS CARD
========================================================================== */

function ProcessCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="relative rounded-[1.4rem] border border-white/[0.08] bg-white/[0.025] p-6">
      <span className="text-[9px] font-black tracking-[0.18em] text-blue-400">
        {number}
      </span>

      <h3 className="mt-5 text-lg font-black text-white">
        {title}
      </h3>

      <p className="mt-3 text-xs leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}