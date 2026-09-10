"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  Database,
  PackageCheck,
  Search,
  Target,
  TrendingUp,
  BrainCircuit,
} from "lucide-react";

type CaseStudyImage = {
  src: string;
  caption: string;
};

type CaseStudy = {
  number: string;
  category: string;
  title: string;
  description: string;
  problem: string;
  approach: string[];
  skills: string[];
  accent: "orange" | "blue" | "cyan" | "pink";
  images: CaseStudyImage[];
};

const caseStudies: CaseStudy[] = [
  {
    number: "01",
    category: "AMAZON · LISTING",
    title: "Amazon Listing Optimization",
    description:
      "Improving Amazon product pages through structured content, keyword placement, catalog quality, and conversion-focused listing optimization.",
    problem:
      "Listings can lose visibility and conversions when content is poorly structured, keywords are not strategically placed, or product information is unclear.",
    approach: [
      "Review existing listing structure",
      "Analyze keywords and search intent",
      "Improve title and bullet-point structure",
      "Review product description and content",
      "Identify conversion and content gaps",
    ],
    skills: [
      "Amazon SEO",
      "Keyword Research",
      "Listing Optimization",
      "Catalog Management",
    ],
    accent: "orange",
    images: [
      {
        src: "/images/case-studies/listing/listing-optimization-1.png",
        caption: "Amazon listing analysis and product-page optimization.",
      },
      {
        src: "/images/case-studies/listing/listing-optimization-2.png",
        caption: "Keyword and content structure used to improve listing relevance.",
      },
      {
        src: "/images/case-studies/listing/listing-optimization-3.png",
        caption: "Product listing content review and optimization workflow.",
      },
      {
        src: "/images/case-studies/listing/listing-optimization-4.png",
        caption: "Final listing optimization and catalog-quality review.",
      },
    ],
  },

  {
    number: "02",
    category: "AMAZON · PPC",
    title: "Amazon PPC Management",
    description:
      "Structured Amazon advertising workflows covering campaign organization, keyword analysis, bid decisions, and performance monitoring.",
    problem:
      "PPC performance can become difficult to manage when campaigns, keywords, search terms, and budgets are not organized around clear objectives.",
    approach: [
      "Review campaign structure",
      "Analyze keyword performance",
      "Review search-term data",
      "Identify optimization opportunities",
      "Monitor advertising performance",
    ],
    skills: [
      "Amazon PPC",
      "Keyword Analysis",
      "Campaign Management",
      "Performance Analysis",
    ],
    accent: "blue",
    images: [
      {
        src: "/images/case-studies/ppc/ppc-management-1.png",
        caption: "Amazon PPC campaign performance and advertising analysis.",
      },
      {
        src: "/images/case-studies/ppc/ppc-management-2.png",
        caption: "Keyword and search-term performance review for PPC optimization.",
      },
      {
        src: "/images/case-studies/ppc/ppc-management-3.png",
        caption: "Campaign structure and advertising performance monitoring.",
      },
      {
        src: "/images/case-studies/ppc/ppc-management-4.png",
        caption: "PPC optimization workflow focused on bids, budgets, and performance.",
      },
    ],
  },

  {
    number: "03",
    category: "AMAZON · PRODUCT RESEARCH",
    title: "Product Research & Hunting",
    description:
      "Data-driven product research focused on identifying viable Amazon opportunities through market analysis, competition review, and product evaluation.",
    problem:
      "Product opportunities can be difficult to identify without systematic analysis of demand, competition, pricing, reviews, and marketplace trends.",
    approach: [
      "Research potential product opportunities",
      "Analyze market demand",
      "Evaluate competitor products",
      "Review pricing and profitability",
      "Identify promising product niches",
    ],
    skills: [
      "Product Research",
      "Market Analysis",
      "Competitor Research",
      "Product Hunting",
    ],
    accent: "cyan",
    images: [
      {
        src: "/images/case-studies/product-research/product-research-1.png",
        caption: "Amazon product research and opportunity identification.",
      },
      {
        src: "/images/case-studies/product-research/product-research-2.png",
        caption: "Market and competitor analysis used during product hunting.",
      },
      {
        src: "/images/case-studies/product-research/product-research-3.png",
        caption: "Product evaluation based on demand, competition, and commercial potential.",
      },
    ],
  },

  {
    number: "04",
    category: "AMAZON · FBA",
    title: "FBA & Inventory Operations",
    description:
      "Amazon FBA and inventory workflows covering stock coordination, replenishment planning, inventory monitoring, and operational decision-making.",
    problem:
      "Poor inventory planning can result in stockouts, excess inventory, storage costs, and interruptions to marketplace sales.",
    approach: [
      "Monitor inventory levels",
      "Review sales velocity",
      "Coordinate replenishment",
      "Identify potential stockout risks",
      "Support FBA inventory planning",
    ],
    skills: [
      "FBA Operations",
      "Inventory Management",
      "Replenishment Planning",
      "Stock Monitoring",
    ],
    accent: "orange",
    images: [
      {
        src: "/images/case-studies/fba-inventory/fba-inventory-1.png",
        caption: "FBA inventory monitoring and stock-level analysis.",
      },
      {
        src: "/images/case-studies/fba-inventory/fba-inventory-2.png",
        caption: "Inventory planning and replenishment coordination workflow.",
      },
    ],
  },

  {
    number: "05",
    category: "E-COMMERCE · ANALYTICS",
    title: "E-commerce Analytics & Reporting",
    description:
      "Structured e-commerce reporting and analysis designed to turn marketplace data into clear performance insights and business decisions.",
    problem:
      "Raw marketplace data can be difficult to interpret when sales, costs, advertising, inventory, and profitability are spread across different reports.",
    approach: [
      "Collect and organize marketplace data",
      "Analyze sales and revenue performance",
      "Review costs and profitability",
      "Track key business metrics",
      "Create structured performance reports",
    ],
    skills: [
      "E-commerce Analytics",
      "Business Reporting",
      "Data Analysis",
      "KPI Monitoring",
    ],
    accent: "cyan",
    images: [
      {
        src: "/images/case-studies/analytics/ecommerce-analytics-1.png",
        caption: "E-commerce sales data and marketplace performance reporting.",
      },
      {
        src: "/images/case-studies/analytics/ecommerce-analytics-2.png",
        caption: "Business KPI analysis and structured e-commerce reporting.",
      },
      {
        src: "/images/case-studies/analytics/ecommerce-analytics-3.png",
        caption: "Performance insights derived from marketplace and business data.",
      },
    ],
  },

  {
    number: "06",
    category: "DATA · SCIENCE & AI",
    title: "Data Science & AI Projects",
    description:
      "Applied Data Science and AI work involving machine learning, deep learning, data analysis, computer vision, and intelligent decision-support workflows.",
    problem:
      "Complex datasets require appropriate analytical and machine-learning approaches to extract useful patterns, predictions, and actionable insights.",
    approach: [
      "Prepare and analyze datasets",
      "Develop machine-learning workflows",
      "Apply deep-learning techniques",
      "Evaluate model performance",
      "Convert analytical results into useful insights",
    ],
    skills: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Data Science",
    ],
    accent: "pink",
    images: [
      {
        src: "/images/case-studies/data-science-ai/data-science-ai-1.png",
        caption: "Data Science workflow involving data preparation and analysis.",
      },
      {
        src: "/images/case-studies/data-science-ai/data-science-ai-2.png",
        caption: "Machine learning or deep learning model development and evaluation.",
      },
      {
        src: "/images/case-studies/data-science-ai/data-science-ai-3.png",
        caption: "AI and analytical results used for extracting meaningful insights.",
      },
    ],
  },
];

const accentStyles = {
  orange: {
    border: "border-orange-500/20",
    badge: "border-orange-500/30 bg-orange-500/10 text-orange-400",
    icon: "border-orange-500/30 bg-orange-500/10 text-orange-400",
    text: "text-orange-400",
    gradient: "from-orange-500/10 via-transparent to-transparent",
  },
  blue: {
    border: "border-blue-500/20",
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-400",
    icon: "border-blue-500/30 bg-blue-500/10 text-blue-400",
    text: "text-blue-400",
    gradient: "from-blue-500/10 via-transparent to-transparent",
  },
  cyan: {
    border: "border-cyan-500/20",
    badge: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
    icon: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
    text: "text-cyan-400",
    gradient: "from-cyan-500/10 via-transparent to-transparent",
  },
  pink: {
    border: "border-pink-500/20",
    badge: "border-pink-500/30 bg-pink-500/10 text-pink-400",
    icon: "border-pink-500/30 bg-pink-500/10 text-pink-400",
    text: "text-pink-400",
    gradient: "from-pink-500/10 via-transparent to-transparent",
  },
};

function getCaseStudyIcon(number: string) {
  switch (number) {
    case "01":
      return Search;
    case "02":
      return Target;
    case "03":
      return TrendingUp;
    case "04":
      return PackageCheck;
    case "05":
      return BarChart3;
    default:
      return BrainCircuit;
  }
}

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-white">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]" />

        <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-28 lg:px-10">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-orange-400">
              <BriefcaseBusiness className="h-3.5 w-3.5" />
              Selected Case Studies
            </div>

            <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-8xl">
              Real workflows.
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-orange-300 to-blue-400 bg-clip-text text-transparent">
                Structured
                <br />
                thinking.
              </span>
            </h1>

            <p className="mt-8 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
              A selection of Amazon marketplace, e-commerce, analytics, Data
              Science, and AI work organized around the problems, workflows,
              and skills involved.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "AMAZON",
                "E-COMMERCE",
                "DATA",
                "AI",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CASE STUDIES
      ========================================================= */}
      <section className="relative">
        <div className="mx-auto max-w-7xl space-y-8 px-6 py-16 lg:px-10 lg:py-24">
          {caseStudies.map((study, index) => {
            const styles = accentStyles[study.accent];
            const Icon = getCaseStudyIcon(study.number);

            return (
              <article
                key={study.number}
                className={`relative overflow-hidden rounded-[32px] border ${styles.border} bg-[#11161e]`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${styles.gradient} pointer-events-none`}
                />

                <div className="relative grid lg:grid-cols-[0.95fr_1.05fr]">
                  {/* =================================================
                      IMAGE GALLERY
                  ================================================= */}
                  <div className="border-b border-white/10 bg-[#10151d] p-5 sm:p-7 lg:border-b-0 lg:border-r lg:p-8">
                    <div className="mb-6 flex items-center justify-between">
                      <span
                        className={`rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] ${styles.badge}`}
                      >
                        Case Study {study.number}
                      </span>

                      <span className="text-5xl font-black text-white/[0.04]">
                        {study.number}
                      </span>
                    </div>

                    <div className="space-y-6">
                      {study.images.map((image, imageIndex) => (
                        <figure
                          key={image.src}
                          className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f14]"
                        >
                          <div className="overflow-hidden">
                            <img
                              src={image.src}
                              alt={`${study.title} — ${image.caption}`}
                              className="block h-auto w-full object-contain transition duration-500 hover:scale-[1.015]"
                            />
                          </div>

                          <figcaption className="border-t border-white/10 px-5 py-4">
                            <div className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                              Project Evidence {imageIndex + 1}
                            </div>

                            <p className="text-sm leading-6 text-slate-300">
                              {image.caption}
                            </p>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>

                  {/* =================================================
                      CASE STUDY DETAILS
                  ================================================= */}
                  <div className="p-7 sm:p-10 lg:p-12">
                    <div className="mb-6 flex items-center gap-4">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${styles.icon}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div
                        className={`text-[10px] font-bold uppercase tracking-[0.25em] ${styles.text}`}
                      >
                        {study.category}
                      </div>
                    </div>

                    <h2 className="max-w-2xl text-3xl font-black tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                      {study.title}
                    </h2>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
                      {study.description}
                    </p>

                    {/* Business Problem */}
                    <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-7">
                      <div
                        className={`mb-4 text-[10px] font-bold uppercase tracking-[0.25em] ${styles.text}`}
                      >
                        Business Problem
                      </div>

                      <p className="text-sm leading-7 text-slate-400 sm:text-base">
                        {study.problem}
                      </p>
                    </div>

                    {/* Approach */}
                    <div className="mt-9">
                      <div
                        className={`mb-5 text-[10px] font-bold uppercase tracking-[0.25em] ${styles.text}`}
                      >
                        Approach
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {study.approach.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${styles.text}`}
                            />

                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mt-9 flex flex-wrap gap-3">
                      {study.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`rounded-lg border px-4 py-2.5 text-xs font-semibold ${styles.badge}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-10 border-t border-white/10 pt-7">
                      <Link
                        href="/contact"
                        className={`group inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.15em] ${styles.text}`}
                      >
                        Discuss a Similar Project
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          BOTTOM CTA
      ========================================================= */}
      <section className="border-t border-white/5">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center lg:py-28">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
            <Database className="h-6 w-6" />
          </div>

          <h2 className="text-3xl font-black tracking-[-0.03em] sm:text-5xl">
            Have a similar project?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400">
            Let&apos;s discuss your Amazon, e-commerce, analytics, Data
            Science, or AI requirements and build a structured workflow around
            your business goals.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500"
          >
            Let&apos;s Work Together
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}