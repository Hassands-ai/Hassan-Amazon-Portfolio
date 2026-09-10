"use client";
import PageClosing from "@/components/sections/PageClosing";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  Database,
  Search,
  Target,
  TrendingUp,
  PackageCheck,
  BrainCircuit,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="bg-white text-slate-900">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,0.10),transparent_30%),radial-gradient(circle_at_85%_70%,rgba(236,72,153,0.08),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(249,115,22,0.08),transparent_35%)]" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-28">
          {/* LEFT */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Amazon Brand Manager
            </div>

            <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Turning Amazon operations into{" "}
              <span className="text-blue-600">measurable growth.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              I&apos;m Hassan Iqbal, an Amazon and E-commerce professional
              focused on marketplace operations, listing optimization, PPC,
              product research, catalog management, FBA, and
              data-driven decision making.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                Amazon
              </span>

              <span className="rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
                E-commerce
              </span>

              <span className="rounded-full border border-pink-200 bg-pink-50 px-4 py-2 text-sm font-semibold text-pink-700">
                Data-Driven
              </span>

              <span className="rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">
                Analytics
              </span>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/case-studies"
                className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                View Case Studies
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50"
              >
                Let&apos;s Work Together
              </Link>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <p className="text-2xl font-extrabold text-slate-950">
                  4+
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Years Experience
                </p>
              </div>

              <div>
                <p className="text-2xl font-extrabold text-slate-950">
                  Amazon
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Marketplace
                </p>
              </div>

              <div>
                <p className="text-2xl font-extrabold text-slate-950">
                  Data
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Driven
                </p>
              </div>

              <div>
                <p className="text-2xl font-extrabold text-slate-950">
                  Growth
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Focused
                </p>
              </div>
            </div>
          </div>

          {/* PROFILE IMAGE */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-8 -top-8 h-24 w-24 rounded-3xl bg-orange-400/20 blur-2xl" />
            <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-pink-400/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 p-3 shadow-2xl shadow-slate-300/40">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-slate-200">
                <Image
                  src="/images/profile/profile.png"
                  alt="Hassan Iqbal - Amazon Brand Manager"
                  width={900}
                  height={1125}
                  priority
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-sm font-extrabold text-white">
                    HI
                  </div>

                  <div>
                    <p className="font-bold text-slate-950">
                      Hassan Iqbal
                    </p>
                    <p className="text-xs font-medium text-slate-500">
                      Amazon Brand Manager · E-commerce Professional
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SPECIALIZATION
      ========================================================= */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              What I Do
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Amazon expertise backed by data.
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              I combine marketplace execution with analytical thinking to
              identify problems, improve performance, and build practical
              solutions for Amazon businesses.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <ServiceCard
              icon={<Search size={22} />}
              title="Product Research"
              text="Market research, opportunity analysis, competition review, and product validation."
              accent="blue"
            />

            <ServiceCard
              icon={<Target size={22} />}
              title="Listing Optimization"
              text="Keyword-focused listings, catalog optimization, content improvements, and conversion support."
              accent="orange"
            />

            <ServiceCard
              icon={<TrendingUp size={22} />}
              title="PPC & Growth"
              text="Campaign structure, performance analysis, optimization, and data-driven growth decisions."
              accent="pink"
            />

            <ServiceCard
              icon={<Database size={22} />}
              title="Analytics"
              text="Performance tracking, reporting, research, and analytical decision support."
              accent="cyan"
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          APPROACH
      ========================================================= */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
                My Approach
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Research → Execute → Optimize
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                Every project starts with understanding the marketplace and
                ends with measurable, practical improvements.
              </p>

              <Link
                href="/process"
                className="mt-7 inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-700"
              >
                Explore my process
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <ProcessCard
                number="01"
                title="Research"
                text="Understand market demand, competition, keywords, products, and opportunities."
                icon={<Search size={20} />}
              />

              <ProcessCard
                number="02"
                title="Execute"
                text="Turn research into optimized listings, campaigns, workflows, and marketplace actions."
                icon={<BriefcaseBusiness size={20} />}
              />

              <ProcessCard
                number="03"
                title="Optimize"
                text="Measure performance, identify gaps, test improvements, and continuously refine."
                icon={<BarChart3 size={20} />}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          WHAT I BRING
          NEW PROFESSIONAL SECTION
      ========================================================= */}
      <section className="relative overflow-hidden border-y border-slate-200 bg-slate-50">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[8%] top-10 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute right-[10%] bottom-10 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Beyond Marketplace Tasks
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              What I bring to your business.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
              A practical combination of Amazon operations, marketplace
              strategy, analytics, and technical problem-solving designed to
              turn business data into better decisions.
            </p>
          </div>

          {/* Capability cards */}
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <CapabilityCard
              icon={<BriefcaseBusiness size={22} />}
              number="01"
              title="Amazon Growth"
              text="Listing optimization, PPC, SEO, product research, catalog management, and marketplace execution."
              accent="blue"
            />

            <CapabilityCard
              icon={<PackageCheck size={22} />}
              number="02"
              title="Operations"
              text="FBA workflows, inventory planning, shipment coordination, catalog operations, and marketplace support."
              accent="orange"
            />

            <CapabilityCard
              icon={<BarChart3 size={22} />}
              number="03"
              title="Analytics"
              text="Business reporting, performance analysis, data organization, KPI tracking, and decision support."
              accent="cyan"
            />

            <CapabilityCard
              icon={<BrainCircuit size={22} />}
              number="04"
              title="Data & AI"
              text="Python, machine learning, deep learning, analytical workflows, and practical AI problem-solving."
              accent="pink"
            />
          </div>

          {/* Bottom capability strip */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="grid divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              <MiniCapability
                title="Amazon"
                text="Marketplace expertise"
              />

              <MiniCapability
                title="E-commerce"
                text="Business operations"
              />

              <MiniCapability
                title="Analytics"
                text="Data-driven decisions"
              />

              <MiniCapability
                title="AI / ML"
                text="Technical solutions"
              />
            </div>
          </div>

          {/* CTA link */}
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              Explore My Services
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          CTA
      ========================================================= */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(37,99,235,0.30),transparent_35%),radial-gradient(circle_at_80%_50%,rgba(236,72,153,0.18),transparent_35%)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-center lg:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
            Let&apos;s Work Together
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Need a stronger Amazon marketplace strategy?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">
            Let&apos;s discuss your marketplace goals and identify practical
            opportunities for improvement and growth.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-extrabold text-slate-950 transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Start a Conversation
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <PageClosing variant="home" />
    </main>
  );
}

/* =========================================================
   SERVICE CARD
========================================================= */

function ServiceCard({
  icon,
  title,
  text,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  accent: "blue" | "orange" | "pink" | "cyan";
}) {
  const styles = {
    blue: "border-blue-200 bg-blue-50 text-blue-600",
    orange: "border-orange-200 bg-orange-50 text-orange-600",
    pink: "border-pink-200 bg-pink-50 text-pink-600",
    cyan: "border-cyan-200 bg-cyan-50 text-cyan-600",
  };

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${styles[accent]}`}
      >
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-extrabold text-slate-950">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        {text}
      </p>

      <div className="mt-5 flex items-center gap-2 text-xs font-bold text-slate-500">
        <CheckCircle2 size={15} />
        Professional execution
      </div>
    </div>
  );
}

/* =========================================================
   PROCESS CARD
========================================================= */

function ProcessCard({
  number,
  title,
  text,
  icon,
}: {
  number: string;
  title: string;
  text: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold tracking-widest text-slate-400">
          {number}
        </span>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white">
          {icon}
        </div>
      </div>

      <h3 className="mt-8 text-xl font-extrabold text-slate-950">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        {text}
      </p>
    </div>
  );
}

/* =========================================================
   CAPABILITY CARD
========================================================= */

function CapabilityCard({
  icon,
  number,
  title,
  text,
  accent,
}: {
  icon: React.ReactNode;
  number: string;
  title: string;
  text: string;
  accent: "blue" | "orange" | "cyan" | "pink";
}) {
  const styles = {
    blue: {
      icon: "border-blue-200 bg-blue-50 text-blue-600",
      number: "text-blue-500",
    },
    orange: {
      icon: "border-orange-200 bg-orange-50 text-orange-600",
      number: "text-orange-500",
    },
    cyan: {
      icon: "border-cyan-200 bg-cyan-50 text-cyan-600",
      number: "text-cyan-500",
    },
    pink: {
      icon: "border-pink-200 bg-pink-50 text-pink-600",
      number: "text-pink-500",
    },
  };

  return (
    <div className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl">
      <div className="flex items-start justify-between">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${styles[accent].icon}`}
        >
          {icon}
        </div>

        <span
          className={`text-xs font-extrabold tracking-[0.18em] ${styles[accent].number}`}
        >
          {number}
        </span>
      </div>

      <h3 className="mt-6 text-lg font-extrabold text-slate-950">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        {text}
      </p>

      <div className="mt-6 h-px w-full bg-slate-100 transition group-hover:bg-slate-200" />

      <div className="mt-4 flex items-center gap-2 text-xs font-bold text-slate-500">
        <CheckCircle2 size={14} />
        Practical &amp; results-focused
      </div>
    </div>
  );
}

/* =========================================================
   MINI CAPABILITY
========================================================= */

function MiniCapability({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="group px-6 py-5 transition hover:bg-slate-50">
      <p className="text-sm font-extrabold text-slate-950">
        {title}
      </p>

      <p className="mt-1 text-xs font-medium text-slate-500">
        {text}
      </p>
    </div>
  );
}