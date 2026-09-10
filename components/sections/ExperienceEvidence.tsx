"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Boxes,
  BriefcaseBusiness,
  CheckCircle2,
  Image as ImageIcon,
  LineChart,
  Search,
  ShoppingCart,
  Sparkles,
} from "lucide-react";

import ImageLightbox from "@/components/ui/ImageLightbox";

interface EvidenceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  imageAlt?: string;
  available: boolean;
  icon: typeof Search;
  accent: "blue" | "cyan" | "indigo" | "orange";
}

const evidenceItems: EvidenceItem[] = [
  {
    id: "listing-optimization",
    title: "Amazon Listing Optimization",
    category: "Amazon • Listings • SEO",
    description:
      "A real work sample demonstrating marketplace listing optimization and the presentation of product information for stronger relevance, clarity, and conversion.",
    image: "/images/portfolio/listing-optimization.png",
    imageAlt:
      "Amazon listing optimization work sample showing professional marketplace listing work",
    available: true,
    icon: ShoppingCart,
    accent: "blue",
  },

  {
    id: "ppc-management",
    title: "Amazon PPC Management",
    category: "Amazon • PPC • Advertising",
    description:
      "Evidence of campaign management, advertising analysis, keyword decisions, and performance-oriented Amazon PPC execution.",
    available: false,
    icon: BarChart3,
    accent: "cyan",
  },

  {
    id: "product-research",
    title: "Product Research & Hunting",
    category: "Amazon • Research • Opportunity",
    description:
      "Research workflows used to evaluate product opportunities, competition, demand, keywords, profitability, and marketplace potential.",
    available: false,
    icon: Search,
    accent: "indigo",
  },

  {
    id: "fba-inventory",
    title: "FBA & Inventory Operations",
    category: "Amazon • FBA • Operations",
    description:
      "Operational experience covering inventory monitoring, FBA workflows, shipment planning, catalog operations, and marketplace execution.",
    available: false,
    icon: Boxes,
    accent: "orange",
  },

  {
    id: "analytics-reporting",
    title: "Analytics & Business Reporting",
    category: "Analytics • Reporting • Insights",
    description:
      "Business-focused analytics and reporting work designed to turn marketplace data into practical insights and better operational decisions.",
    available: false,
    icon: LineChart,
    accent: "blue",
  },

  {
    id: "data-science-ai",
    title: "Data Science & AI Projects",
    category: "Python • Machine Learning • AI",
    description:
      "Selected Data Science and AI work supporting the analytical advantage behind my Amazon and e-commerce execution.",
    available: false,
    icon: Sparkles,
    accent: "cyan",
  },
];

const accentStyles: Record<
  EvidenceItem["accent"],
  {
    icon: string;
    border: string;
    glow: string;
  }
> = {
  blue: {
    icon: "border-blue-400/20 bg-blue-500/10 text-blue-300",
    border: "hover:border-blue-400/30",
    glow: "from-blue-500/10",
  },

  cyan: {
    icon: "border-cyan-400/20 bg-cyan-400/10 text-cyan-300",
    border: "hover:border-cyan-400/30",
    glow: "from-cyan-400/10",
  },

  indigo: {
    icon: "border-indigo-400/20 bg-indigo-500/10 text-indigo-300",
    border: "hover:border-indigo-400/30",
    glow: "from-indigo-500/10",
  },

  orange: {
    icon: "border-orange-400/20 bg-orange-500/10 text-orange-300",
    border: "hover:border-orange-400/30",
    glow: "from-orange-500/10",
  },
};

export default function ExperienceEvidence() {
  const [selectedEvidence, setSelectedEvidence] =
    useState<EvidenceItem | null>(null);

  const closeLightbox = () => {
    setSelectedEvidence(null);
  };

  return (
    <>
      <section
        id="evidence"
        className="relative overflow-hidden border-t border-white/[0.06] bg-[#08111f] py-24 sm:py-28 lg:py-32"
      >
        {/* =========================================================
            BACKGROUND
        ========================================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute left-[-10%] top-[-15%] h-[420px] w-[420px] rounded-full bg-blue-500/[0.05] blur-[120px]" />

          <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-400/[0.04] blur-[140px]" />

          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* =========================================================
              HEADER
          ========================================================== */}

          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.5,
              }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-blue-400" />

              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-300">
                Selected Work
              </span>
            </motion.div>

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
                amount: 0.2,
              }}
              transition={{
                duration: 0.55,
                delay: 0.05,
              }}
            >
              <h2 className="max-w-4xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                Experience you can{" "}
                <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  see.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
                Selected work samples across Amazon operations, marketplace
                growth, analytics, and Data Science. Real evidence is added
                progressively as each work category is documented.
              </p>
            </motion.div>
          </div>

          {/* =========================================================
              SUMMARY CARDS
          ========================================================== */}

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
              amount: 0.2,
            }}
            transition={{
              duration: 0.55,
              delay: 0.12,
            }}
            className="mt-10 grid gap-4 sm:grid-cols-3"
          >
            <SummaryItem
              icon={BriefcaseBusiness}
              label="Professional Focus"
              value="Amazon & E-commerce"
            />

            <SummaryItem
              icon={CheckCircle2}
              label="Evidence Approach"
              value="Real Work Samples"
            />

            <SummaryItem
              icon={Sparkles}
              label="Additional Advantage"
              value="Data + AI"
            />
          </motion.div>

          {/* =========================================================
              EVIDENCE GRID
          ========================================================== */}

          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {evidenceItems.map((item, index) => (
              <EvidenceCard
                key={item.id}
                item={item}
                index={index}
                onOpen={() => {
                  if (item.available) {
                    setSelectedEvidence(item);
                  }
                }}
              />
            ))}
          </div>

          {/* =========================================================
              TRUST NOTE
          ========================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.5,
              delay: 0.15,
            }}
            className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
          >
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-400/[0.07] text-blue-300">
                <ImageIcon size={18} />
              </div>

              <div>
                <p className="text-sm font-medium text-slate-200">
                  Evidence-first portfolio
                </p>

                <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
                  Additional screenshots and documented work samples will be
                  added as the portfolio expands. No unsupported results or
                  fabricated business metrics are presented.
                </p>
              </div>
            </div>

            <div className="hidden shrink-0 text-xs font-medium uppercase tracking-[0.16em] text-slate-600 sm:block">
              Real work • Professional presentation
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          LIGHTBOX
      ========================================================== */}

      {selectedEvidence?.available &&
        selectedEvidence.image && (
          <ImageLightbox
            isOpen={Boolean(selectedEvidence)}
            imageSrc={selectedEvidence.image}
            imageAlt={
              selectedEvidence.imageAlt ||
              selectedEvidence.title
            }
            title={selectedEvidence.title}
            description={selectedEvidence.description}
            category={selectedEvidence.category}
            onClose={closeLightbox}
          />
        )}
    </>
  );
}

/* ========================================================================== */
/* SUMMARY ITEM                                                               */
/* ========================================================================== */

interface SummaryItemProps {
  icon: typeof BriefcaseBusiness;
  label: string;
  value: string;
}

function SummaryItem({
  icon: Icon,
  label,
  value,
}: SummaryItemProps) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition duration-300 hover:border-white/[0.12] hover:bg-white/[0.035]">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-slate-300">
          <Icon size={17} />
        </div>

        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-600">
            {label}
          </p>

          <p className="mt-1 text-sm font-medium text-slate-200">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* EVIDENCE CARD                                                              */
/* ========================================================================== */

interface EvidenceCardProps {
  item: EvidenceItem;
  index: number;
  onOpen: () => void;
}

function EvidenceCard({
  item,
  index,
  onOpen,
}: EvidenceCardProps) {
  const Icon = item.icon;

  const accent =
    accentStyles[item.accent];

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.5,
        delay: Math.min(
          index * 0.07,
          0.35
        ),
      }}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b1727] transition-all duration-300 ${accent.border}`}
    >
      {/* Accent glow */}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${accent.glow} to-transparent opacity-60`}
      />

      {/* =========================================================
          IMAGE / PLACEHOLDER
      ========================================================== */}

      <button
        type="button"
        onClick={onOpen}
        disabled={!item.available}
        className={`relative block w-full text-left ${
          item.available
            ? "cursor-pointer"
            : "cursor-default"
        }`}
        aria-label={
          item.available
            ? `Open ${item.title} evidence`
            : `${item.title} evidence coming soon`
        }
      >
        {item.available &&
        item.image ? (
          <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.08] bg-[#060c16]">
            <img
              src={item.image}
              alt={
                item.imageAlt ||
                item.title
              }
              loading="lazy"
              className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.025]"
            />

            {/* Gradient overlay */}

            <div className="absolute inset-0 bg-gradient-to-t from-[#050b14]/90 via-transparent to-transparent opacity-80" />

            {/* View button */}

            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-2 text-xs font-medium text-white backdrop-blur-md transition duration-300 group-hover:border-cyan-300/30 group-hover:bg-black/60">
              <ImageIcon size={14} />

              View Evidence
            </div>

            {/* Real work badge */}

            <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-300 backdrop-blur-md">
              <CheckCircle2 size={12} />

              Real Work
            </div>
          </div>
        ) : (
          <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-[#0d192a] to-[#08111f]">
            {/* Decorative grid */}

            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
                backgroundSize:
                  "32px 32px",
              }}
            />

            <div className="relative flex flex-col items-center px-6 text-center">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${accent.icon}`}
              >
                <Icon size={24} />
              </div>

              <span className="mt-4 rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Evidence Coming Soon
              </span>
            </div>
          </div>
        )}
      </button>

      {/* =========================================================
          CARD CONTENT
      ========================================================== */}

      <div className="relative p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              {item.category}
            </p>

            <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-white">
              {item.title}
            </h3>
          </div>

          {item.available && (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.035] text-slate-400 transition duration-300 group-hover:border-cyan-400/20 group-hover:bg-cyan-400/[0.08] group-hover:text-cyan-300">
              <ArrowUpRight size={17} />
            </div>
          )}
        </div>

        <p className="mt-4 text-sm leading-6 text-slate-400">
          {item.description}
        </p>

        {/* Status */}

        <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4">
          {item.available ? (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

              <span className="text-xs font-medium text-emerald-300">
                Available for review
              </span>
            </>
          ) : (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />

              <span className="text-xs font-medium text-slate-500">
                Work sample will be added
              </span>
            </>
          )}
        </div>
      </div>
    </motion.article>
  );
}