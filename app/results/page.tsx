"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  LineChart,
  Maximize2,
  Target,
  TrendingUp,
  X,
} from "lucide-react";

type ResultItem = {
  number: string;
  category: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  accent: "blue" | "cyan" | "orange" | "pink";
  image: string;
  imageTitle: string;
  imageCaption: string;
  capabilities: string[];
};

const results: ResultItem[] = [
  {
    number: "01",
    category: "AMAZON · LISTINGS · SEO",
    title: "Listing Optimization",
    description:
      "Listing structure, keyword placement, content clarity, catalog quality, and conversion-focused optimization.",
    metric: "VIEW",
    metricLabel: "WORK EVIDENCE",
    accent: "blue",
    image:
      "/images/case-studies/listing/listing-optimization-1.png",
    imageTitle: "Amazon Listing Optimization",
    imageCaption:
      "Amazon listing workflow showing product-page optimization and structured marketplace content.",
    capabilities: [
      "Listing structure",
      "Keyword placement",
      "Content optimization",
      "Catalog management",
    ],
  },

  {
    number: "02",
    category: "AMAZON · PPC · ADVERTISING",
    title: "PPC Management",
    description:
      "Campaign management, keyword analysis, advertising decisions, bid optimization, and performance monitoring.",
    metric: "VIEW",
    metricLabel: "WORK EVIDENCE",
    accent: "orange",
    image:
      "/images/case-studies/ppc/ppc-management-1.png",
    imageTitle: "Amazon PPC Management",
    imageCaption:
      "Amazon PPC workflow covering advertising campaign analysis, keyword performance, and optimization.",
    capabilities: [
      "Campaign management",
      "Keyword analysis",
      "Bid optimization",
      "Performance monitoring",
    ],
  },

  {
    number: "03",
    category: "AMAZON · RESEARCH · HUNTING",
    title: "Product Research",
    description:
      "Product opportunity research using demand, competition, keywords, profitability, and marketplace potential.",
    metric: "VIEW",
    metricLabel: "WORK EVIDENCE",
    accent: "cyan",
    image:
      "/images/case-studies/product-research/product-research-1.png",
    imageTitle: "Amazon Product Research",
    imageCaption:
      "Product research workflow evaluating marketplace opportunities, demand, competition, and product potential.",
    capabilities: [
      "Market research",
      "Demand analysis",
      "Competition analysis",
      "Product opportunity",
    ],
  },

  {
    number: "04",
    category: "AMAZON · FBA · OPERATIONS",
    title: "FBA & Inventory",
    description:
      "Inventory monitoring, shipment planning, FBA workflows, catalog operations, and marketplace execution.",
    metric: "VIEW",
    metricLabel: "WORK EVIDENCE",
    accent: "pink",
    image:
      "/images/case-studies/fba-inventory/fba-inventory-1.png",
    imageTitle: "Amazon FBA & Inventory",
    imageCaption:
      "FBA and inventory workflow showing operational planning, stock management, and fulfillment activities.",
    capabilities: [
      "Inventory monitoring",
      "FBA operations",
      "Shipment planning",
      "Stock management",
    ],
  },

  {
    number: "05",
    category: "ANALYTICS · REPORTING",
    title: "Business Reporting",
    description:
      "Marketplace reporting and analytical workflows designed to transform operational data into useful business decisions.",
    metric: "VIEW",
    metricLabel: "WORK EVIDENCE",
    accent: "blue",
    image:
      "/images/case-studies/analytics/ecommerce-analytics-1.png",
    imageTitle: "E-commerce Analytics & Reporting",
    imageCaption:
      "E-commerce analytics workflow turning marketplace sales and operational data into structured business reporting.",
    capabilities: [
      "Sales reporting",
      "Data analysis",
      "Performance tracking",
      "Business insights",
    ],
  },

  {
    number: "06",
    category: "DATA · AI · ANALYTICS",
    title: "Data Science Projects",
    description:
      "Selected Data Science and AI work supporting analytical thinking, machine learning, and data-driven problem solving.",
    metric: "VIEW",
    metricLabel: "PROJECT EVIDENCE",
    accent: "cyan",
    image:
      "/images/case-studies/data-science-ai/data-science-ai-1.png",
    imageTitle: "Data Science & AI Project",
    imageCaption:
      "Data Science and AI project evidence demonstrating analytical, machine-learning, and AI-based problem solving.",
    capabilities: [
      "Data Science",
      "Machine Learning",
      "AI workflows",
      "Data-driven solutions",
    ],
  },
];

const accentStyles = {
  blue: {
    text: "text-blue-400",
    lightText: "text-blue-300",
    bg: "bg-blue-500/10",
    border: "border-blue-400/20",
    strongBorder: "border-blue-400/30",
    glow: "bg-blue-500/[0.10]",
    gradient: "from-blue-500/30 via-blue-500/5 to-transparent",
  },

  cyan: {
    text: "text-cyan-400",
    lightText: "text-cyan-300",
    bg: "bg-cyan-500/10",
    border: "border-cyan-400/20",
    strongBorder: "border-cyan-400/30",
    glow: "bg-cyan-500/[0.10]",
    gradient: "from-cyan-500/30 via-cyan-500/5 to-transparent",
  },

  orange: {
    text: "text-orange-400",
    lightText: "text-orange-300",
    bg: "bg-orange-500/10",
    border: "border-orange-400/20",
    strongBorder: "border-orange-400/30",
    glow: "bg-orange-500/[0.10]",
    gradient: "from-orange-500/30 via-orange-500/5 to-transparent",
  },

  pink: {
    text: "text-pink-400",
    lightText: "text-pink-300",
    bg: "bg-pink-500/10",
    border: "border-pink-400/20",
    strongBorder: "border-pink-400/30",
    glow: "bg-pink-500/[0.10]",
    gradient: "from-pink-500/30 via-pink-500/5 to-transparent",
  },
};

export default function ResultsPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [imageError, setImageError] = useState(false);

  const activeResult =
    activeIndex !== null ? results[activeIndex] : null;

  const openEvidence = (index: number) => {
    setActiveIndex(index);
    setImageError(false);
  };

  const closeEvidence = () => {
    setActiveIndex(null);
    setImageError(false);
  };

  const showPrevious = () => {
    if (activeIndex === null) return;

    setActiveIndex(
      activeIndex === 0
        ? results.length - 1
        : activeIndex - 1
    );

    setImageError(false);
  };

  const showNext = () => {
    if (activeIndex === null) return;

    setActiveIndex(
      activeIndex === results.length - 1
        ? 0
        : activeIndex + 1
    );

    setImageError(false);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#070b12] text-white">

      {/* ============================================================
          HERO
      ============================================================ */}

      <section className="relative overflow-hidden border-b border-white/[0.07]">

        <div className="pointer-events-none absolute -left-56 -top-48 h-[650px] w-[650px] rounded-full bg-blue-600/[0.10] blur-[160px]" />

        <div className="pointer-events-none absolute -right-56 top-0 h-[600px] w-[600px] rounded-full bg-orange-500/[0.07] blur-[160px]" />

        <div className="pointer-events-none absolute bottom-[-250px] left-[40%] h-[550px] w-[550px] rounded-full bg-cyan-500/[0.06] blur-[160px]" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="relative mx-auto max-w-[1200px] px-5 pb-24 pt-20 sm:px-8 lg:pb-32 lg:pt-28">

          <div className="max-w-5xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/[0.07] px-4 py-2">

              <TrendingUp
                size={12}
                className="text-cyan-400"
              />

              <span className="text-[9px] font-black uppercase tracking-[0.24em] text-cyan-300">
                Results &amp; Performance
              </span>

            </div>

            <h1 className="mt-7 text-[clamp(3.2rem,8vw,7rem)] font-black leading-[0.86] tracking-[-0.075em]">

              Work that can be

              <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-orange-400 bg-clip-text text-transparent">
                inspected.
              </span>

            </h1>

            <p className="mt-8 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
              Selected evidence from Amazon marketplace operations,
              listing optimization, PPC, product research, FBA,
              analytics, and Data Science work.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">

              <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-[9px] font-black uppercase tracking-[0.14em] text-blue-300">
                Amazon
              </span>

              <span className="rounded-full border border-orange-400/20 bg-orange-500/10 px-4 py-2 text-[9px] font-black uppercase tracking-[0.14em] text-orange-300">
                PPC
              </span>

              <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-[9px] font-black uppercase tracking-[0.14em] text-cyan-300">
                Analytics
              </span>

              <span className="rounded-full border border-pink-400/20 bg-pink-500/10 px-4 py-2 text-[9px] font-black uppercase tracking-[0.14em] text-pink-300">
                Data Science
              </span>

            </div>

          </div>

        </div>

      </section>

      {/* ============================================================
          QUICK STATS
      ============================================================ */}

      <section className="border-b border-white/[0.07] bg-[#090e17]">

        <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 lg:py-16">

          <div className="grid gap-4 md:grid-cols-3">

            <div className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition hover:border-blue-400/20">

              <div className="flex items-center gap-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10">
                  <BarChart3
                    size={18}
                    className="text-blue-400"
                  />
                </div>

                <div>
                  <p className="text-xl font-black text-white">
                    Amazon
                  </p>

                  <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-slate-600">
                    Marketplace Operations
                  </p>
                </div>

              </div>

            </div>

            <div className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition hover:border-orange-400/20">

              <div className="flex items-center gap-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-500/10">
                  <Target
                    size={18}
                    className="text-orange-400"
                  />
                </div>

                <div>
                  <p className="text-xl font-black text-white">
                    4+ Years
                  </p>

                  <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-slate-600">
                    Practical Experience
                  </p>
                </div>

              </div>

            </div>

            <div className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition hover:border-cyan-400/20">

              <div className="flex items-center gap-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10">
                  <LineChart
                    size={18}
                    className="text-cyan-400"
                  />
                </div>

                <div>
                  <p className="text-xl font-black text-white">
                    Data + AI
                  </p>

                  <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-slate-600">
                    Analytical Edge
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ============================================================
          VERTICAL RESULTS
      ============================================================ */}

      <section className="relative bg-[#070b12]">

        {/* Vertical timeline */}

        <div className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/[0.10] to-transparent lg:block" />

        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="mb-16 max-w-3xl">

            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
              Selected Evidence
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-0.055em] text-white sm:text-5xl">
              Six areas of practical work.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              Each section below is connected directly to the
              corresponding Case Study evidence. Scroll through
              the work one project at a time.
            </p>

          </div>

          <div className="space-y-10 lg:space-y-16">

            {results.map((item, index) => {

              const styles = accentStyles[item.accent];

              const imageFirst = index % 2 === 0;

              return (

                <article
                  key={item.title}
                  className="group relative"
                >

                  {/* Timeline number */}

                  <div className="relative z-10 mb-4 flex items-center gap-4 lg:absolute lg:left-1/2 lg:top-10 lg:-translate-x-1/2">

                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full border ${styles.strongBorder} ${styles.bg} bg-[#0b1018] shadow-[0_0_30px_rgba(0,0,0,.35)]`}
                    >
                      <span
                        className={`text-[10px] font-black ${styles.text}`}
                      >
                        {item.number}
                      </span>
                    </div>

                  </div>

                  <div className="overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0c121c] transition duration-500 group-hover:border-white/[0.14] group-hover:shadow-[0_30px_90px_rgba(0,0,0,.28)]">

                    <div
                      className={`grid lg:grid-cols-2 ${
                        imageFirst
                          ? ""
                          : "lg:[&>div:first-child]:order-2"
                      }`}
                    >

                      {/* ==================================================
                          IMAGE PANEL
                      ================================================== */}

                      <div className="relative min-h-[360px] overflow-hidden bg-[#101722] sm:min-h-[430px] lg:min-h-[520px]">

                        <img
                          src={item.image}
                          alt={item.imageTitle}
                          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                        />

                        {/* Image gradient */}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${styles.gradient} opacity-25`}
                        />

                        {/* Grid overlay */}

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-[0.08]"
                          style={{
                            backgroundImage:
                              "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
                            backgroundSize: "48px 48px",
                          }}
                        />

                        {/* Evidence badge */}

                        <div className="absolute left-6 top-6 rounded-full border border-emerald-400/20 bg-emerald-500/15 px-3 py-2 backdrop-blur-md">

                          <span className="text-[8px] font-black uppercase tracking-[0.17em] text-emerald-300">
                            Evidence Ready
                          </span>

                        </div>

                        {/* Large number */}

                        <div className="absolute right-6 top-5">

                          <span className="text-[70px] font-black leading-none tracking-[-0.08em] text-white/[0.08]">
                            {item.number}
                          </span>

                        </div>

                        {/* Image information */}

                        <div className="absolute bottom-6 left-6 right-6">

                          <p
                            className={`text-[9px] font-black uppercase tracking-[0.18em] ${styles.lightText}`}
                          >
                            {item.category}
                          </p>

                          <p className="mt-2 text-xl font-black text-white sm:text-2xl">
                            {item.imageTitle}
                          </p>

                          <p className="mt-2 max-w-xl text-xs leading-5 text-slate-300">
                            {item.imageCaption}
                          </p>

                        </div>

                        {/* Full image button */}

                        <button
                          type="button"
                          onClick={() => openEvidence(index)}
                          className="absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/65 text-white backdrop-blur-md transition hover:bg-black/85"
                          aria-label={`View ${item.title} evidence`}
                        >
                          <Maximize2 size={15} />
                        </button>

                      </div>

                      {/* ==================================================
                          CONTENT PANEL
                      ================================================== */}

                      <div className="relative flex flex-col justify-between p-7 sm:p-9 lg:p-12">

                        <div>

                          <div className="flex items-center justify-between gap-4">

                            <p
                              className={`text-[9px] font-black uppercase tracking-[0.2em] ${styles.text}`}
                            >
                              {item.category}
                            </p>

                            <span className="hidden text-[9px] font-black uppercase tracking-[0.15em] text-slate-700 sm:block">
                              RESULT {item.number}
                            </span>

                          </div>

                          <h3 className="mt-5 max-w-xl text-3xl font-black leading-[0.95] tracking-[-0.045em] text-white sm:text-4xl lg:text-[3.2rem]">
                            {item.title}
                          </h3>

                          <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400">
                            {item.description}
                          </p>

                          {/* Capabilities */}

                          <div className="mt-8 grid gap-3 sm:grid-cols-2">

                            {item.capabilities.map(
                              (capability) => (

                                <div
                                  key={capability}
                                  className="flex items-center gap-3"
                                >

                                  <div
                                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${styles.border} ${styles.bg}`}
                                  >
                                    <CheckCircle2
                                      size={12}
                                      className={styles.text}
                                    />
                                  </div>

                                  <span className="text-xs font-medium text-slate-400">
                                    {capability}
                                  </span>

                                </div>

                              )
                            )}

                          </div>

                        </div>

                        {/* Bottom action */}

                        <div className="mt-10 border-t border-white/[0.07] pt-7">

                          <div className="flex items-end justify-between gap-5">

                            <div>

                              <p className="text-3xl font-black tracking-[-0.04em] text-white">
                                {item.metric}
                              </p>

                              <p className="mt-1 text-[7px] font-black uppercase tracking-[0.18em] text-slate-600">
                                {item.metricLabel}
                              </p>

                            </div>

                            <button
                              type="button"
                              onClick={() => openEvidence(index)}
                              className={`group/button flex items-center gap-3 rounded-xl border ${styles.strongBorder} ${styles.bg} px-5 py-3 transition hover:scale-[1.02]`}
                            >

                              <span
                                className={`text-[9px] font-black uppercase tracking-[0.15em] ${styles.lightText}`}
                              >
                                View Evidence
                              </span>

                              <ArrowRight
                                size={15}
                                className={`${styles.text} transition-transform group-hover/button:translate-x-1`}
                              />

                            </button>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* ============================================================
          FINAL CTA
      ============================================================ */}

      <section className="border-t border-white/[0.07] bg-[#090e17]">

        <div className="mx-auto max-w-[1000px] px-5 py-20 sm:px-8 lg:py-24">

          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.025] p-8 sm:p-12">

            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/[0.08] blur-[90px]" />

            <div className="relative">

              <p className="text-[9px] font-black uppercase tracking-[0.22em] text-orange-400">
                Evidence First
              </p>

              <h3 className="mt-4 max-w-2xl text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl">
                Real work should be easy to inspect.
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
                The Results section is connected directly to the
                evidence images used throughout the Case Studies.
                Every project can be opened and inspected individually.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ============================================================
          IMAGE LIGHTBOX
      ============================================================ */}

      {activeResult && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeResult.title} evidence`}
          onClick={closeEvidence}
        >

          <div
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0b1018] shadow-[0_40px_120px_rgba(0,0,0,.7)]"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Header */}

            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">

              <div>

                <p className="text-[8px] font-black uppercase tracking-[0.2em] text-blue-400">
                  Portfolio Evidence
                </p>

                <h3 className="mt-1 text-sm font-black text-white sm:text-base">
                  {activeResult.imageTitle}
                </h3>

              </div>

              <button
                type="button"
                onClick={closeEvidence}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:bg-white/[0.08] hover:text-white"
                aria-label="Close image"
              >
                <X size={18} />
              </button>

            </div>

            {/* Main image */}

            <div className="relative flex min-h-[320px] flex-1 items-center justify-center overflow-auto bg-[#05080d] p-4 sm:p-8">

              {!imageError ? (

                <img
                  src={activeResult.image}
                  alt={activeResult.imageTitle}
                  className="max-h-[68vh] max-w-full rounded-lg object-contain"
                  onError={() => setImageError(true)}
                />

              ) : (

                <div className="flex max-w-md flex-col items-center justify-center text-center">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">

                    <ImageIcon
                      size={25}
                      className="text-slate-600"
                    />

                  </div>

                  <h4 className="mt-6 text-lg font-black text-white">
                    Evidence image could not be loaded
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Check that this Case Studies image exists at:
                  </p>

                  <code className="mt-3 max-w-full overflow-auto rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] text-cyan-400">
                    {activeResult.image}
                  </code>

                </div>

              )}

            </div>

            {/* Caption */}

            <div className="border-t border-white/[0.08] px-5 py-4 sm:px-6">

              <p className="text-[8px] font-black uppercase tracking-[0.18em] text-slate-600">
                Evidence Caption
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-400">
                {activeResult.imageCaption}
              </p>

            </div>

            {/* Footer */}

            <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-4 sm:px-6">

              <button
                type="button"
                onClick={showPrevious}
                className="flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-[10px] font-black uppercase tracking-[0.1em] text-slate-400 transition hover:text-white"
              >
                <ChevronLeft size={14} />
                Previous
              </button>

              <span className="text-[9px] font-bold text-slate-700">
                {activeIndex !== null
                  ? `${activeIndex + 1} / ${results.length}`
                  : ""}
              </span>

              <button
                type="button"
                onClick={showNext}
                className="flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-[10px] font-black uppercase tracking-[0.1em] text-slate-400 transition hover:text-white"
              >
                Next
                <ChevronRight size={14} />
              </button>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}