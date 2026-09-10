"use client";
import PageClosing from "@/components/sections/PageClosing";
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

type EvidenceImage = {
  src: string;
  caption: string;
};

type ResultItem = {
  category: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  accent: "blue" | "cyan" | "orange" | "pink";
  images: EvidenceImage[];
};

const results: ResultItem[] = [
  {
    category: "AMAZON · LISTINGS · SEO",
    title: "Listing Optimization",
    description:
      "Listing structure, keyword placement, content clarity, catalog quality, and conversion-focused optimization.",
    metric: "04",
    metricLabel: "EVIDENCE FILES",
    accent: "blue",
    images: [
      {
        src: "/images/case-studies/listing/listing-optimization-1.png",
        caption:
          "Amazon listing optimization workflow showing product-page structure and content organization.",
      },
      {
        src: "/images/case-studies/listing/listing-optimization-2.png",
        caption:
          "Listing content and keyword optimization evidence focused on improving search relevance.",
      },
      {
        src: "/images/case-studies/listing/listing-optimization-3.png",
        caption:
          "Amazon Flat File management covering bulk listing updates, SKU/ASIN data, product attributes, pricing, inventory, and catalog content.",
      },
      {
        src: "/images/case-studies/listing/listing-optimization-4.png",
        caption:
          "Amazon detail page optimization covering listing health, structured product content, and accurate color & size variations for a seamless customer shopping experience.",
      },
    ],
  },

  {
    category: "AMAZON · PPC · ADVERTISING",
    title: "PPC Management",
    description:
      "Campaign management, keyword analysis, advertising decisions, bid optimization, and performance monitoring.",
    metric: "04",
    metricLabel: "EVIDENCE FILES",
    accent: "orange",
    images: [
      {
        src: "/images/case-studies/ppc/ppc-management-1.png",
        caption:
          "Amazon PPC campaign management through Helium 10 Adtomic, covering campaign structure, automation rules, keyword targeting, bid optimization, and performance monitoring.",
      },
      {
        src: "/images/case-studies/ppc/ppc-management-2.png",
        caption:
          "Amazon PPC sales performance on a new account, demonstrating data-driven optimization and continuous ROAS improvement through targeted campaign management.",
      },
      {
        src: "/images/case-studies/ppc/ppc-management-3.png",
        caption:
          "Amazon advertising performance demonstrating my PPC strategy for achieving efficient ACoS, optimizing bids, and maximizing profitable sales.",
      },
      {
        src: "/images/case-studies/ppc/ppc-management-4.png",
        caption:
          "Amazon PPC search-term analysis for harvesting high-performing keywords from Auto Campaigns and strategically transferring them into targeted campaigns for growth.",
      },
    ],
  },

  {
    category: "AMAZON · RESEARCH · HUNTING",
    title: "Product Research",
    description:
      "Product opportunity research using demand, competition, keywords, profitability, and marketplace potential.",
    metric: "03",
    metricLabel: "EVIDENCE FILES",
    accent: "cyan",
    images: [
      {
        src: "/images/case-studies/product-research/product-research-1.png",
        caption:
          "Amazon product research evidence focused on identifying potential product opportunities.",
      },
      {
        src: "/images/case-studies/product-research/product-research-2.png",
        caption:
          "Product research comparison covering demand, competition, keywords, and marketplace positioning.",
      },
      {
        src: "/images/case-studies/product-research/product-research-3.png",
        caption:
          "Product opportunity analysis used to evaluate commercial potential and research findings.",
      },
    ],
  },

  {
    category: "AMAZON · FBA · OPERATIONS",
    title: "FBA & Inventory",
    description:
      "Inventory monitoring, shipment planning, FBA workflows, catalog operations, and marketplace execution.",
    metric: "04",
    metricLabel: "EVIDENCE FILES",
    accent: "pink",
    images: [
      {
        src: "/images/case-studies/fba-inventory/fba-inventory-1.png",
        caption:
          "Amazon FBA operations evidence showing inventory and fulfillment workflow management.",
      },
      {
        src: "/images/case-studies/fba-inventory/fba-inventory-2.png",
        caption:
          "Inventory monitoring and stock-management evidence used to support operational decisions.",
      },
    ],
  },

  {
    category: "ANALYTICS · REPORTING",
    title: "Business Reporting",
    description:
      "Marketplace reporting and analytical workflows designed to transform operational data into useful decisions.",
    metric: "03",
    metricLabel: "EVIDENCE FILES",
    accent: "blue",
    images: [
      {
        src: "/images/case-studies/analytics/ecommerce-analytics-1.png",
        caption:
          "E-commerce order and shipment tracking to monitor order status, delivery timelines, shipment progress, and fulfillment performance.",
      },
      {
        src: "/images/case-studies/analytics/ecommerce-analytics-2.png",
        caption:
          "Business reporting evidence showing structured analysis of operational and sales information.",
      },
      {
        src: "/images/case-studies/analytics/ecommerce-analytics-3.png",
        caption:
          "Amazon account sales reporting and performance analysis used to track revenue, orders, sales trends, and key marketplace performance insights.",
      },
    ],
  },

  {
    category: "DATA · AI · ANALYTICS",
    title: "Data Science Projects",
    description:
      "Selected Data Science and AI work supporting analytical thinking, Power BI, and data-driven problem solving.",
    metric: "04",
    metricLabel: "EVIDENCE FILES",
    accent: "cyan",
    images: [
      {
        src: "/images/case-studies/data-science-ai/data-science-ai-1.png",
        caption:
          "Data Science project evidence showing analytical or Data Visualization work.",
      },
      {
        src: "/images/case-studies/data-science-ai/data-science-ai-2.png",
        caption:
          "Power BI & Tableau dashboards demonstrating data visualization, KPI tracking, and data-driven business insights.",
      },
      {
        src: "/images/case-studies/data-science-ai/data-science-ai-3.png",
        caption:
          "AI-powered E-commerce Chatbot project demonstrating automated customer support, product assistance, and customer query handling.",
      },
    ],
  },
];

const accentStyles = {
  blue: {
    text: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-400/20",
    gradient: "from-blue-500/20",
    ring: "ring-blue-400/20",
  },

  cyan: {
    text: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-400/20",
    gradient: "from-cyan-500/20",
    ring: "ring-cyan-400/20",
  },

  orange: {
    text: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-400/20",
    gradient: "from-orange-500/20",
    ring: "ring-orange-400/20",
  },

  pink: {
    text: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-400/20",
    gradient: "from-pink-500/20",
    ring: "ring-pink-400/20",
  },
};

export default function ResultsPage() {
  const [activeResultIndex, setActiveResultIndex] = useState<number | null>(
    null
  );

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const [imageError, setImageError] = useState(false);

  const activeResult =
    activeResultIndex !== null ? results[activeResultIndex] : null;

  const activeImage =
    activeResult !== null
      ? activeResult.images[activeImageIndex]
      : null;

  const openEvidence = (resultIndex: number, imageIndex = 0) => {
    setActiveResultIndex(resultIndex);
    setActiveImageIndex(imageIndex);
    setImageError(false);
  };

  const closeEvidence = () => {
    setActiveResultIndex(null);
    setActiveImageIndex(0);
    setImageError(false);
  };

  const showPreviousImage = () => {
    if (!activeResult) return;

    setActiveImageIndex((current) =>
      current === 0 ? activeResult.images.length - 1 : current - 1
    );

    setImageError(false);
  };

  const showNextImage = () => {
    if (!activeResult) return;

    setActiveImageIndex((current) =>
      current === activeResult.images.length - 1 ? 0 : current + 1
    );

    setImageError(false);
  };

  const showPreviousResult = () => {
    if (activeResultIndex === null) return;

    const nextResultIndex =
      activeResultIndex === 0
        ? results.length - 1
        : activeResultIndex - 1;

    setActiveResultIndex(nextResultIndex);
    setActiveImageIndex(0);
    setImageError(false);
  };

  const showNextResult = () => {
    if (activeResultIndex === null) return;

    const nextResultIndex =
      activeResultIndex === results.length - 1
        ? 0
        : activeResultIndex + 1;

    setActiveResultIndex(nextResultIndex);
    setActiveImageIndex(0);
    setImageError(false);
  };

  return (
    <main className="overflow-hidden bg-[#070b12] text-white">
      {/* ============================================================
          HERO
      ============================================================ */}

      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div className="pointer-events-none absolute -left-48 -top-40 h-[600px] w-[600px] rounded-full bg-blue-600/[0.10] blur-[150px]" />

        <div className="pointer-events-none absolute -right-48 top-0 h-[500px] w-[500px] rounded-full bg-orange-500/[0.07] blur-[150px]" />

        <div className="pointer-events-none absolute bottom-[-200px] left-[45%] h-[450px] w-[450px] rounded-full bg-cyan-500/[0.06] blur-[140px]" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="relative mx-auto max-w-[1200px] px-5 pb-20 pt-20 sm:px-8 lg:pb-28 lg:pt-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/[0.07] px-4 py-2">
              <TrendingUp
                size={12}
                className="text-cyan-400"
              />

              <span className="text-[9px] font-black uppercase tracking-[0.24em] text-cyan-300">
                Results &amp; Performance
              </span>
            </div>

            <h1 className="mt-7 text-[clamp(3rem,7vw,6.5rem)] font-black leading-[0.88] tracking-[-0.07em]">
              Work that can be
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-orange-400 bg-clip-text text-transparent">
                inspected.
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
              Real evidence from Amazon marketplace operations,
              listing optimization, PPC, product research, FBA,
              analytics, reporting, and Data Science projects.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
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
          PERFORMANCE INTRO
      ============================================================ */}

      <section className="border-b border-white/[0.07] bg-[#090e17]">
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 lg:py-18">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <BarChart3 size={18} />
              </div>

              <p className="mt-5 text-2xl font-black text-white">
                Amazon
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Marketplace operations
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                <Target size={18} />
              </div>

              <p className="mt-5 text-2xl font-black text-white">
                4+ Years
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Practical e-commerce experience
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <LineChart size={18} />
              </div>

              <p className="mt-5 text-2xl font-black text-white">
                Data + AI
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Analytical advantage
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          RESULTS GRID
      ============================================================ */}

      <section className="bg-[#070b12]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="mb-12">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
              Selected Evidence
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-0.055em] text-white sm:text-5xl">
              Explore the work.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
              Browse real screenshots across Amazon listings, PPC,
              product research, FBA operations, analytics, and Data
              Science projects.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {results.map((item, resultIndex) => {
              const styles = accentStyles[item.accent];

              const previewImage = item.images[0];

              return (
                <article
                  key={item.title}
                  className="group overflow-hidden rounded-[1.7rem] border border-white/[0.08] bg-[#0c121c] transition duration-300 hover:-translate-y-1 hover:border-white/[0.14] hover:shadow-[0_25px_70px_rgba(0,0,0,.25)]"
                >
                  {/* ==================================================
                      IMAGE PREVIEW
                  ================================================== */}

                  <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.07] bg-[#101722]">
                    <img
                      src={previewImage.src}
                      alt={`${item.title} evidence`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />

                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${styles.gradient} via-transparent to-transparent opacity-30`}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                    <div className="absolute left-4 top-4 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 backdrop-blur-md">
                      <span className="text-[8px] font-black uppercase tracking-[0.16em] text-emerald-300">
                        Real Evidence
                      </span>
                    </div>

                    <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 backdrop-blur-md">
                      <span className="text-[8px] font-black uppercase tracking-[0.14em] text-white">
                        {item.images.length} Images
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openEvidence(resultIndex, 0)}
                      className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-black/65 px-4 py-3 text-[10px] font-black uppercase tracking-[0.12em] text-white backdrop-blur-md transition hover:bg-black/85"
                    >
                      <Maximize2 size={13} />
                      View All Evidence
                    </button>
                  </div>

                  {/* ==================================================
                      CARD CONTENT
                  ================================================== */}

                  <div className="p-6">
                    <p
                      className={`text-[8px] font-black uppercase tracking-[0.2em] ${styles.text}`}
                    >
                      {item.category}
                    </p>

                    <h3 className="mt-3 text-xl font-black tracking-[-0.025em] text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 min-h-[72px] text-xs leading-6 text-slate-500">
                      {item.description}
                    </p>

                    <div className="mt-6 flex items-end justify-between border-t border-white/[0.07] pt-5">
                      <div>
                        <p className="text-2xl font-black text-white">
                          {item.metric}
                        </p>

                        <p className="mt-1 text-[7px] font-black uppercase tracking-[0.16em] text-slate-600">
                          {item.metricLabel}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => openEvidence(resultIndex, 0)}
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${styles.border} ${styles.bg} transition group-hover:scale-105`}
                        aria-label={`View ${item.title} evidence`}
                      >
                        <ArrowRight
                          size={15}
                          className={styles.text}
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          EVIDENCE NOTE
      ============================================================ */}

      <section className="border-t border-white/[0.07] bg-[#090e17]">
        <div className="mx-auto max-w-[1000px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="rounded-[1.7rem] border border-orange-400/10 bg-orange-500/[0.035] p-7 sm:p-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-500/10">
                <CheckCircle2
                  size={18}
                  className="text-orange-400"
                />
              </div>

              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-orange-400">
                  Evidence First
                </p>

                <h3 className="mt-2 text-xl font-black text-white">
                  Real work. Clear context. Professional presentation.
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  These evidence galleries are designed to show practical
                  marketplace execution and analytical work without
                  exposing confidential client information, account
                  identifiers, customer information, or private business
                  data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          EVIDENCE LIGHTBOX
      ============================================================ */}

      {activeResult && activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeResult.title} evidence viewer`}
          onClick={closeEvidence}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-7xl flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0b1018] shadow-[0_40px_120px_rgba(0,0,0,.7)]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* ======================================================
                MODAL HEADER
            ====================================================== */}

            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[8px] font-black uppercase tracking-[0.2em] text-blue-400">
                  Portfolio Evidence
                </p>

                <h3 className="mt-1 truncate text-sm font-black text-white sm:text-base">
                  {activeResult.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeEvidence}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:bg-white/[0.08] hover:text-white"
                aria-label="Close evidence viewer"
              >
                <X size={18} />
              </button>
            </div>

            {/* ======================================================
                IMAGE VIEWER
            ====================================================== */}

            <div className="relative flex min-h-[360px] flex-1 items-center justify-center overflow-hidden bg-[#05080d] p-4 sm:min-h-[520px] sm:p-8">
              {!imageError ? (
                <img
                  src={activeImage.src}
                  alt={activeImage.caption}
                  className="max-h-[65vh] max-w-full rounded-lg object-contain shadow-[0_20px_80px_rgba(0,0,0,.45)]"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="flex max-w-md flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10">
                    <ImageIcon
                      size={25}
                      className="text-red-400"
                    />
                  </div>

                  <h4 className="mt-6 text-lg font-black text-white">
                    Evidence image could not be loaded
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    Check that the image exists at:
                  </p>

                  <code className="mt-3 max-w-full break-all rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] text-cyan-400">
                    {activeImage.src}
                  </code>
                </div>
              )}
            </div>

            {/* ======================================================
                IMAGE CAPTION
            ====================================================== */}

            <div className="border-t border-white/[0.08] bg-[#0b1018] px-5 py-4 sm:px-6">
              <p className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-600">
                Evidence {activeImageIndex + 1} of{" "}
                {activeResult.images.length}
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                {activeImage.caption}
              </p>
            </div>

            {/* ======================================================
                THUMBNAILS
            ====================================================== */}

            <div className="border-t border-white/[0.08] bg-[#090d14] px-4 py-4 sm:px-6">
              <div className="flex gap-3 overflow-x-auto pb-1">
                {activeResult.images.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => {
                      setActiveImageIndex(index);
                      setImageError(false);
                    }}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition sm:h-20 sm:w-28 ${
                      index === activeImageIndex
                        ? "border-blue-400 ring-2 ring-blue-400/20"
                        : "border-white/10 opacity-60 hover:opacity-100"
                    }`}
                    aria-label={`Open evidence ${index + 1}`}
                  >
                    <img
                      src={image.src}
                      alt=""
                      className="h-full w-full object-cover"
                    />

                    <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1.5 py-0.5 text-[8px] font-black text-white">
                      {index + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* ======================================================
                NAVIGATION
            ====================================================== */}

            <div className="flex flex-col gap-3 border-t border-white/[0.08] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <button
                type="button"
                onClick={showPreviousImage}
                className="flex h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-[10px] font-black uppercase tracking-[0.1em] text-slate-400 transition hover:bg-white/[0.08] hover:text-white"
              >
                <ChevronLeft size={14} />
                Previous Image
              </button>

              <div className="flex items-center justify-center gap-3">
                <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-600">
                  {activeImageIndex + 1} / {activeResult.images.length}
                </span>
              </div>

              <button
                type="button"
                onClick={showNextImage}
                className="flex h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-[10px] font-black uppercase tracking-[0.1em] text-slate-400 transition hover:bg-white/[0.08] hover:text-white"
              >
                Next Image
                <ChevronRight size={14} />
              </button>
            </div>

            {/* ======================================================
                CATEGORY NAVIGATION
            ====================================================== */}

            <div className="border-t border-white/[0.08] px-4 py-3 sm:px-6">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={showPreviousResult}
                  className="text-[8px] font-black uppercase tracking-[0.12em] text-slate-600 transition hover:text-white"
                >
                  ← Previous Category
                </button>

                <span className="text-center text-[8px] font-black uppercase tracking-[0.14em] text-slate-700">
                  {activeResult.category}
                </span>

                <button
                  type="button"
                  onClick={showNextResult}
                  className="text-[8px] font-black uppercase tracking-[0.12em] text-slate-600 transition hover:text-white"
                >
                  Next Category →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <PageClosing variant="case-studies" />
    </main>
  );
}