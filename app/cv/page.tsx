"use client";

import {
  ArrowDownToLine,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  PackageCheck,
  Search,
  Settings2,
  ShoppingCart,
  Sparkles,
  Target,
} from "lucide-react";

const CV_FILE = "/Hassan_Iqbal_CV.pdf";

const amazonSkills = [
  "Amazon Seller Central",
  "Listing Optimization",
  "Amazon PPC",
  "Product Research",
  "Keyword Research",
  "FBA Operations",
  "Inventory Management",
  "Catalog Management",
  "Flat File Management",
  "Shipment Plan Creation",
  "EBC / A+ Content",
  "Amazon Brand Management",
];

const marketplaces = [
  "Amazon",
  "eBay",
  "Walmart",
  "Temu",
];

const tools = [
  "Helium 10",
  "Adtomic",
  "Amazon Seller Central",
  "Microsoft Excel",
  "Power BI",
  "Tableau",
  "Python",
  "SQL",
];

const strengths = [
  {
    icon: Search,
    title: "Research",
    text: "Product hunting, keyword research, market analysis, competitor research, and opportunity evaluation.",
    accent: "orange",
  },
  {
    icon: Target,
    title: "Optimization",
    text: "Listing SEO, content structure, PPC optimization, catalog quality, and conversion-focused improvements.",
    accent: "blue",
  },
  {
    icon: Settings2,
    title: "Operations",
    text: "FBA workflows, inventory monitoring, shipment planning, flat files, and Seller Central execution.",
    accent: "cyan",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    text: "Marketplace reporting, performance analysis, Excel workflows, dashboards, and data-driven decisions.",
    accent: "pink",
  },
];

const accentStyles: Record<
  string,
  {
    icon: string;
    bg: string;
    border: string;
  }
> = {
  orange: {
    icon: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-400/20",
  },
  blue: {
    icon: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-400/20",
  },
  cyan: {
    icon: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-400/20",
  },
  pink: {
    icon: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-400/20",
  },
};

export default function CVPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060a11] text-white">
      {/* ============================================================
          HERO
      ============================================================ */}

      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div className="pointer-events-none absolute -left-48 -top-40 h-[600px] w-[600px] rounded-full bg-blue-600/[0.10] blur-[150px]" />

        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-500/[0.07] blur-[140px]" />

        <div className="pointer-events-none absolute bottom-[-250px] left-[45%] h-[500px] w-[500px] rounded-full bg-cyan-500/[0.05] blur-[140px]" />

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
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2">
                <FileSpreadsheet
                  size={12}
                  className="text-blue-400"
                />

                <span className="text-[9px] font-black uppercase tracking-[0.22em] text-blue-300">
                  Professional Profile
                </span>
              </div>

              <h1 className="mt-7 text-[clamp(3rem,7vw,6.5rem)] font-black leading-[0.87] tracking-[-0.07em]">
                Hassan
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-orange-400 bg-clip-text text-transparent">
                  Iqbal.
                </span>
              </h1>

              <p className="mt-7 text-xl font-bold text-slate-300 sm:text-2xl">
                Amazon Brand Manager · E-commerce Specialist
              </p>

              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
                4+ years of practical experience across Amazon marketplace
                operations, listings, PPC, product research, FBA, inventory,
                catalog management, and data-driven e-commerce workflows.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-orange-400/20 bg-orange-500/10 px-4 py-2 text-[10px] font-black text-orange-300">
                  4+ YEARS EXPERIENCE
                </span>

                <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-[10px] font-black text-blue-300">
                  AMAZON
                </span>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-[10px] font-black text-cyan-300">
                  DATA SCIENCE
                </span>
              </div>

              {/* HERO ACTIONS */}

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={CV_FILE}
                  download="Hassan_Iqbal_CV.pdf"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-black text-white shadow-[0_15px_40px_rgba(37,99,235,.22)] transition hover:-translate-y-1 hover:bg-blue-500"
                >
                  <ArrowDownToLine
                    size={16}
                    className="transition-transform group-hover:translate-y-0.5"
                  />

                  Download CV

                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                <a
                  href={CV_FILE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/[0.10] bg-white/[0.035] px-6 text-sm font-black text-slate-300 transition hover:border-blue-400/30 hover:text-white"
                >
                  <FileSpreadsheet size={16} />

                  Preview CV
                </a>

                <a
                  href="#experience"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/[0.10] bg-white/[0.035] px-6 text-sm font-black text-slate-300 transition hover:border-blue-400/30 hover:text-white"
                >
                  View Experience
                </a>
              </div>

              <p className="mt-4 text-[10px] font-semibold text-slate-600">
                PDF CV · Professional profile · Ready to download
              </p>
            </div>

            {/* PROFILE SUMMARY CARD */}

            <div className="rounded-[2rem] border border-white/[0.08] bg-[#0b111a] p-6 shadow-[0_30px_90px_rgba(0,0,0,.28)] sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-lg font-black">
                  HI
                </div>

                <div>
                  <p className="text-sm font-black text-white">
                    Hassan Iqbal
                  </p>

                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-600">
                    Amazon Brand Manager
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
                  <p className="text-[8px] font-black uppercase tracking-[0.16em] text-orange-400">
                    Experience
                  </p>

                  <p className="mt-2 text-3xl font-black text-white">
                    4+
                  </p>

                  <p className="mt-1 text-[9px] text-slate-600">
                    Years
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
                  <p className="text-[8px] font-black uppercase tracking-[0.16em] text-blue-400">
                    Focus
                  </p>

                  <p className="mt-2 text-xl font-black text-white">
                    E-commerce
                  </p>

                  <p className="mt-1 text-[9px] text-slate-600">
                    Marketplace
                  </p>
                </div>
              </div>

              <div className="mt-3 rounded-2xl border border-cyan-400/10 bg-cyan-500/[0.035] p-5">
                <div className="flex items-center gap-2">
                  <Sparkles
                    size={14}
                    className="text-cyan-400"
                  />

                  <span className="text-[8px] font-black uppercase tracking-[0.18em] text-cyan-400">
                    Decision Framework
                  </span>
                </div>

                <p className="mt-4 text-xl font-black text-white">
                  Data → Insight → Action
                </p>

                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Combining marketplace execution with analytical thinking
                  and data-driven decision making.
                </p>
              </div>

              {/* CV QUICK ACCESS */}

              <a
                href={CV_FILE}
                download="Hassan_Iqbal_CV.pdf"
                className="group mt-4 flex items-center justify-between rounded-2xl border border-blue-400/15 bg-blue-500/[0.045] p-4 transition hover:border-blue-400/30 hover:bg-blue-500/[0.08]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
                    <ArrowDownToLine size={16} />
                  </div>

                  <div>
                    <p className="text-xs font-black text-white">
                      Download Professional CV
                    </p>

                    <p className="mt-1 text-[9px] text-slate-600">
                      Hassan_Iqbal_CV.pdf
                    </p>
                  </div>
                </div>

                <ArrowRight
                  size={16}
                  className="text-blue-400 transition-transform group-hover:translate-x-1"
                />
              </a>

              <div className="mt-5 flex items-center gap-2 text-[9px] font-bold text-slate-500">
                <MapPin size={13} className="text-blue-400" />
                Pakistan
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          PROFESSIONAL SUMMARY
      ============================================================ */}

      <section className="border-b border-white/[0.07] bg-[#080d15]">
        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:items-start">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-400">
                Professional Summary
              </p>

              <h2 className="mt-4 text-3xl font-black leading-[0.95] tracking-[-0.05em] text-white sm:text-4xl">
                Marketplace execution backed by data.
              </h2>
            </div>

            <div>
              <p className="text-sm leading-8 text-slate-400 sm:text-base">
                Amazon-focused e-commerce professional with 4+ years of
                hands-on experience managing marketplace workflows across
                listings, PPC, product research, FBA, inventory, catalog
                operations, and brand management.
              </p>

              <p className="mt-5 text-sm leading-8 text-slate-500 sm:text-base">
                My work combines practical Seller Central execution with a
                growing Data Science background, allowing marketplace
                problems to be approached through structured analysis,
                reporting, optimization, and measurable decision making.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Amazon marketplace operations",
                  "Listing & SEO optimization",
                  "PPC & advertising workflows",
                  "Product research & sourcing",
                  "FBA & inventory operations",
                  "Data-driven reporting",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3"
                  >
                    <CheckCircle2
                      size={14}
                      className="shrink-0 text-blue-400"
                    />

                    <span className="text-xs font-semibold text-slate-400">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          EXPERIENCE
      ============================================================ */}

      <section
        id="experience"
        className="border-b border-white/[0.07] bg-[#060a11]"
      >
        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="mb-12">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
              Experience
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-0.055em] text-white sm:text-5xl">
              Amazon &amp; e-commerce experience.
            </h2>
          </div>

          <div className="relative">
            <div className="absolute bottom-0 left-[15px] top-0 hidden w-px bg-gradient-to-b from-blue-500/40 via-cyan-500/20 to-transparent sm:block" />

            <div className="relative grid gap-7 sm:grid-cols-[32px_1fr]">
              <div className="hidden h-8 w-8 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/10 sm:flex">
                <BriefcaseBusiness
                  size={14}
                  className="text-blue-400"
                />
              </div>

              <div className="rounded-[1.7rem] border border-white/[0.08] bg-white/[0.025] p-7 sm:p-9">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-400">
                      Professional Experience
                    </p>

                    <h3 className="mt-3 text-2xl font-black tracking-[-0.035em] text-white">
                      Amazon Brand Manager
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-slate-500">
                      Amazon &amp; E-commerce Operations
                    </p>
                  </div>

                  <span className="w-fit rounded-full border border-orange-400/20 bg-orange-500/10 px-3 py-2 text-[9px] font-black text-orange-300">
                    4+ YEARS
                  </span>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: ShoppingCart,
                      title: "Marketplace Management",
                      text: "Managed Amazon marketplace activities including listings, catalog workflows, product research, and operational execution.",
                    },
                    {
                      icon: Target,
                      title: "PPC & Advertising",
                      text: "Worked with Amazon PPC workflows, campaign analysis, optimization, and performance-oriented advertising decisions.",
                    },
                    {
                      icon: PackageCheck,
                      title: "FBA & Inventory",
                      text: "Handled inventory monitoring, shipment planning, FBA workflows, and marketplace stock operations.",
                    },
                    {
                      icon: FileSpreadsheet,
                      title: "Catalog & Flat Files",
                      text: "Worked with catalog updates, flat files, listing data, product information, and Seller Central operational tasks.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-white/[0.07] bg-black/10 p-5"
                      >
                        <Icon
                          size={18}
                          className="text-cyan-400"
                        />

                        <h4 className="mt-4 text-sm font-black text-white">
                          {item.title}
                        </h4>

                        <p className="mt-2 text-xs leading-6 text-slate-600">
                          {item.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CORE EXPERTISE
      ============================================================ */}

      <section className="bg-[#080d15]">
        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="mb-12">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
              Core Expertise
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-0.055em] text-white sm:text-5xl">
              Skills built around the workflow.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {strengths.map((item) => {
              const Icon = item.icon;
              const colors = accentStyles[item.accent];

              return (
                <div
                  key={item.title}
                  className={`rounded-[1.6rem] border border-white/[0.08] bg-white/[0.025] p-7 ${colors.border}`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${colors.border} ${colors.bg}`}
                  >
                    <Icon
                      size={19}
                      className={colors.icon}
                    />
                  </div>

                  <h3 className="mt-6 text-xl font-black text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          AMAZON SKILLS
      ============================================================ */}

      <section className="border-y border-white/[0.07] bg-[#060a11]">
        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-400">
                Amazon Skills
              </p>

              <h2 className="mt-4 text-3xl font-black leading-[0.95] tracking-[-0.05em] text-white sm:text-4xl">
                Practical marketplace capabilities.
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-500">
                A broad operational skill set covering the main areas of
                Amazon private-label and marketplace management.
              </p>
            </div>

            <div className="flex flex-wrap content-start gap-2">
              {amazonSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-[10px] font-bold text-slate-400 transition hover:border-blue-400/25 hover:text-blue-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          DATA SCIENCE + ANALYTICS
      ============================================================ */}

      <section className="bg-[#080d15]">
        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="rounded-[2rem] border border-blue-400/10 bg-gradient-to-br from-blue-500/[0.06] via-white/[0.02] to-cyan-500/[0.04] p-7 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
                  <Database size={21} />
                </div>

                <p className="mt-7 text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
                  Data Science Edge
                </p>

                <h2 className="mt-4 text-3xl font-black leading-[0.95] tracking-[-0.05em] text-white sm:text-4xl">
                  E-commerce experience with a Data Science mindset.
                </h2>

                <p className="mt-5 text-sm leading-7 text-slate-500">
                  Currently pursuing an MS in Data Science, building stronger
                  capabilities in machine learning, deep learning, analytics,
                  computer vision, and data-driven problem solving.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "Python",
                  "Machine Learning",
                  "Deep Learning",
                  "Data Analytics",
                  "Data Visualization",
                  "Computer Vision",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/10 p-4"
                  >
                    <Layers3
                      size={15}
                      className="text-cyan-400"
                    />

                    <span className="text-xs font-bold text-slate-400">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          TOOLS & MARKETPLACES
      ============================================================ */}

      <section className="border-y border-white/[0.07] bg-[#060a11]">
        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-[1.7rem] border border-white/[0.08] bg-white/[0.025] p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                  <Settings2 size={18} />
                </div>

                <h3 className="text-xl font-black text-white">
                  Tools &amp; Platforms
                </h3>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-white/[0.08] bg-black/10 px-3 py-2 text-[10px] font-bold text-slate-500"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[1.7rem] border border-white/[0.08] bg-white/[0.025] p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <ShoppingCart size={18} />
                </div>

                <h3 className="text-xl font-black text-white">
                  Marketplaces
                </h3>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {marketplaces.map((marketplace) => (
                  <div
                    key={marketplace}
                    className="rounded-xl border border-white/[0.07] bg-black/10 p-4 text-center"
                  >
                    <span className="text-xs font-black text-slate-400">
                      {marketplace}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          EDUCATION
      ============================================================ */}

      <section className="bg-[#080d15]">
        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
                Education
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-[-0.055em] text-white">
                Academic foundation.
              </h2>
            </div>

            <div className="rounded-[1.7rem] border border-white/[0.08] bg-white/[0.025] p-7 sm:p-9">
              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-400">
                  <GraduationCap size={21} />
                </div>

                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-cyan-400">
                    2024 – 2026
                  </p>

                  <h3 className="mt-2 text-xl font-black text-white">
                    MS Data Science
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-slate-500">
                    University of Lahore
                  </p>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    Graduate-level study focused on data science, machine
                    learning, deep learning, analytics, and research-oriented
                    problem solving.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          DOWNLOAD / CONTACT CTA
      ============================================================ */}

      <section className="border-t border-white/[0.07] bg-[#060a11]">
        <div className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 lg:py-24">
          <div className="relative overflow-hidden rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-8 shadow-[0_30px_90px_rgba(37,99,235,.18)] sm:p-12">
            <div className="pointer-events-none absolute -right-24 -top-32 h-[350px] w-[350px] rounded-full bg-cyan-400/15 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-32 -left-20 h-[300px] w-[300px] rounded-full bg-orange-400/10 blur-[100px]" />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.22em] text-blue-100">
                  Professional Profile
                </p>

                <h2 className="mt-4 max-w-2xl text-3xl font-black leading-[0.95] tracking-[-0.055em] text-white sm:text-5xl">
                  Looking for Amazon expertise?
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100/70">
                  Review my professional profile, download my CV, or get in
                  touch to discuss an Amazon, e-commerce, analytics, or
                  AI-related requirement.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {/* DOWNLOAD CV */}

                <a
                  href={CV_FILE}
                  download="Hassan_Iqbal_CV.pdf"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-black text-blue-700 transition hover:-translate-y-1 hover:bg-slate-100"
                >
                  <ArrowDownToLine size={16} />

                  Download CV

                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                {/* PREVIEW CV */}

                <a
                  href={CV_FILE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 text-sm font-black text-white transition hover:bg-white/15"
                >
                  <FileSpreadsheet size={15} />

                  Preview CV
                </a>

                {/* CONTACT */}

                <a
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 text-sm font-black text-white transition hover:bg-white/15"
                >
                  Contact Me

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                <a
                  href="mailto:mrhassaniqbal67@gmail.com"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 text-sm font-black text-white transition hover:bg-white/15"
                >
                  <Mail size={15} />
                  Email
                </a>
              </div>
            </div>

            {/* DOWNLOAD STATUS */}

            <div className="relative mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2">
                <CheckCircle2
                  size={14}
                  className="text-cyan-200"
                />

                <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-blue-100/70">
                  CV Available
                </span>
              </div>

              <span className="text-blue-100/30">•</span>

              <span className="text-[9px] font-semibold text-blue-100/60">
                Hassan_Iqbal_CV.pdf
              </span>

              <span className="text-blue-100/30">•</span>

              <span className="text-[9px] font-semibold text-blue-100/60">
                Ready for download
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}