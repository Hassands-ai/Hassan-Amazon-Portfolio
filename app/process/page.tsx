"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Lightbulb,
  Rocket,
  Search,
  Settings2,
  Target,
  TrendingUp,
  Workflow,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    label: "Understand the business",
    description:
      "Start by understanding the product, marketplace, current situation, goals, challenges, and priorities before recommending actions.",
    icon: Search,
    accent: "orange",
    points: [
      "Business and product context",
      "Marketplace situation",
      "Current challenges",
      "Goals and priorities",
    ],
  },
  {
    number: "02",
    title: "Research",
    label: "Find the opportunity",
    description:
      "Review relevant marketplace information, competitors, keywords, listings, advertising data, inventory signals, or operational information.",
    icon: FileSearch,
    accent: "blue",
    points: [
      "Keyword research",
      "Competitor analysis",
      "Listing review",
      "Performance data",
    ],
  },
  {
    number: "03",
    title: "Plan",
    label: "Build the strategy",
    description:
      "Translate research findings into a practical action plan with clear priorities, tasks, and expected objectives.",
    icon: Lightbulb,
    accent: "cyan",
    points: [
      "Prioritize opportunities",
      "Define action items",
      "Set workflow structure",
      "Align with objectives",
    ],
  },
  {
    number: "04",
    title: "Execute",
    label: "Implement the work",
    description:
      "Carry out the agreed marketplace activities carefully, keeping data, content, campaigns, and operational workflows organized.",
    icon: Settings2,
    accent: "pink",
    points: [
      "Listing updates",
      "PPC implementation",
      "Catalog operations",
      "FBA support",
    ],
  },
  {
    number: "05",
    title: "Optimize",
    label: "Improve what matters",
    description:
      "Review available performance signals, identify what needs attention, and refine the relevant part of the marketplace workflow.",
    icon: TrendingUp,
    accent: "blue",
    points: [
      "Performance review",
      "Search-term analysis",
      "Content refinement",
      "Campaign optimization",
    ],
  },
  {
    number: "06",
    title: "Report",
    label: "Communicate clearly",
    description:
      "Summarize completed work, relevant observations, current priorities, and the next recommended actions.",
    icon: BarChart3,
    accent: "orange",
    points: [
      "Work summary",
      "Performance observations",
      "Open priorities",
      "Next actions",
    ],
  },
];

const accentStyles: Record<
  string,
  {
    color: string;
    bg: string;
    border: string;
    glow: string;
  }
> = {
  orange: {
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-400/20",
    glow: "bg-orange-500/10",
  },
  blue: {
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-400/20",
    glow: "bg-blue-500/10",
  },
  cyan: {
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-400/20",
    glow: "bg-cyan-500/10",
  },
  pink: {
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-400/20",
    glow: "bg-pink-500/10",
  },
};

export default function ProcessPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060a11] text-white">

      {/* ============================================================
          HERO
      ============================================================ */}

      <section className="relative overflow-hidden border-b border-white/[0.07]">

        <div className="pointer-events-none absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-600/[0.10] blur-[140px]" />

        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.07] blur-[140px]" />

        <div className="pointer-events-none absolute bottom-[-250px] left-[40%] h-[500px] w-[500px] rounded-full bg-orange-500/[0.04] blur-[140px]" />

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

          <div className="grid gap-12 lg:grid-cols-[1fr_.75fr] lg:items-center">

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2">

                <Workflow
                  size={12}
                  className="text-blue-400"
                />

                <span className="text-[9px] font-black uppercase tracking-[0.22em] text-blue-300">
                  My Process
                </span>

              </div>

              <h1 className="mt-7 text-[clamp(3rem,7vw,6.3rem)] font-black leading-[0.87] tracking-[-0.07em]">

                Research.

                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-orange-400 bg-clip-text text-transparent">
                  Execute. Optimize.
                </span>

              </h1>

              <p className="mt-8 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
                A structured workflow designed to turn an Amazon business
                challenge into research, action, optimization, and clear
                communication.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">

                {[
                  "Research First",
                  "Structured Execution",
                  "Performance Review",
                  "Continuous Improvement",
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

            {/* PROCESS VISUAL */}

            <div className="relative">

              <div className="rounded-[2rem] border border-white/[0.08] bg-[#0b111a] p-6 shadow-[0_30px_80px_rgba(0,0,0,.25)] sm:p-8">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-cyan-400">
                      Workflow
                    </p>

                    <p className="mt-1 text-sm font-black text-white">
                      From problem to action
                    </p>

                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Workflow size={17} />
                  </div>

                </div>

                <div className="mt-7 space-y-2">

                  {[
                    ["01", "Discover", "orange"],
                    ["02", "Research", "blue"],
                    ["03", "Plan", "cyan"],
                    ["04", "Execute", "pink"],
                    ["05", "Optimize", "blue"],
                    ["06", "Report", "orange"],
                  ].map(([number, title, accent]) => {

                    const colors = accentStyles[accent];

                    return (
                      <div
                        key={number}
                        className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
                      >

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${colors.bg} ${colors.color} text-[8px] font-black`}
                        >
                          {number}
                        </span>

                        <span className="text-xs font-bold text-slate-300">
                          {title}
                        </span>

                        <div className="ml-auto h-1 w-10 rounded-full bg-white/[0.06]">

                          <div
                            className={`h-full rounded-full ${colors.bg.replace(
                              "/10",
                              "/60"
                            )}`}
                            style={{
                              width:
                                number === "01"
                                  ? "35%"
                                  : number === "02"
                                    ? "50%"
                                    : number === "03"
                                      ? "62%"
                                      : number === "04"
                                        ? "76%"
                                        : number === "05"
                                          ? "88%"
                                          : "100%",
                            }}
                          />

                        </div>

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
          PROCESS INTRO
      ============================================================ */}

      <section className="border-b border-white/[0.07] bg-[#080d15]">

        <div className="mx-auto max-w-[1050px] px-5 py-16 text-center sm:px-8 lg:py-20">

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-400">
            <Target size={20} />
          </div>

          <p className="mt-6 text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
            The principle
          </p>

          <h2 className="mt-4 text-3xl font-black leading-[0.95] tracking-[-0.05em] text-white sm:text-4xl">
            The process adapts to the problem,
            <span className="text-cyan-400">
              {" "}
              not the other way around.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">
            A PPC problem may require a different workflow from a listing
            project or inventory issue. The common foundation is understanding
            the problem first, then applying the right Amazon process.
          </p>

        </div>

      </section>

      {/* ============================================================
          SIX STEPS
      ============================================================ */}

      <section className="bg-[#060a11]">

        <div className="mx-auto max-w-[1250px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="mb-14 max-w-3xl">

            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-400">
              Six-stage workflow
            </p>

            <h2 className="mt-5 text-4xl font-black leading-[0.92] tracking-[-0.055em] sm:text-5xl">
              A clear path from
              <span className="block text-orange-400">
                question to execution.
              </span>
            </h2>

          </div>

          <div className="space-y-5">

            {steps.map((step, index) => (
              <ProcessStep
                key={step.number}
                step={step}
                index={index}
              />
            ))}

          </div>

        </div>

      </section>

      {/* ============================================================
          WORK PRINCIPLES
      ============================================================ */}

      <section className="border-y border-white/[0.07] bg-[#080d15]">

        <div className="mx-auto max-w-[1250px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="grid gap-5 md:grid-cols-3">

            <PrincipleCard
              icon={ClipboardCheck}
              title="Structured"
              text="Tasks are organized around a defined objective rather than handled as disconnected activities."
              accent="blue"
            />

            <PrincipleCard
              icon={BarChart3}
              title="Data-aware"
              text="Relevant marketplace information is considered before decisions and during performance review."
              accent="cyan"
            />

            <PrincipleCard
              icon={CheckCircle2}
              title="Transparent"
              text="Communication focuses on completed work, observations, limitations, and practical next steps."
              accent="orange"
            />

          </div>

        </div>

      </section>

      {/* ============================================================
          CLIENT COLLABORATION
      ============================================================ */}

      <section className="bg-[#060a11]">

        <div className="mx-auto max-w-[1150px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="rounded-[2rem] border border-white/[0.08] bg-[#0b111a] p-7 sm:p-10 lg:p-14">

            <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">

              <div>

                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
                  Client collaboration
                </p>

                <h2 className="mt-4 text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl">
                  Clear communication throughout the workflow.
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500">
                  Good execution depends on understanding expectations,
                  communicating progress, identifying blockers, and keeping
                  priorities visible.
                </p>

                <div className="mt-7 space-y-3">

                  {[
                    "Understand the objective",
                    "Confirm the required scope",
                    "Communicate relevant findings",
                    "Execute the agreed work",
                    "Review and discuss next actions",
                  ].map((item) => (

                    <div
                      key={item}
                      className="flex items-center gap-3"
                    >

                      <CheckCircle2
                        size={15}
                        className="text-blue-400"
                      />

                      <span className="text-xs font-semibold text-slate-400">
                        {item}
                      </span>

                    </div>

                  ))}

                </div>

              </div>

              <div className="grid grid-cols-2 gap-3">

                {[
                  {
                    number: "01",
                    title: "Scope",
                    icon: ClipboardCheck,
                  },
                  {
                    number: "02",
                    title: "Research",
                    icon: Search,
                  },
                  {
                    number: "03",
                    title: "Action",
                    icon: Rocket,
                  },
                  {
                    number: "04",
                    title: "Review",
                    icon: TrendingUp,
                  },
                ].map((item) => {

                  const Icon = item.icon;

                  return (
                    <div
                      key={item.number}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5"
                    >

                      <span className="text-[8px] font-black text-blue-400">
                        {item.number}
                      </span>

                      <Icon
                        size={19}
                        className="mt-5 text-slate-400"
                      />

                      <p className="mt-4 text-xs font-black text-white">
                        {item.title}
                      </p>

                    </div>
                  );

                })}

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
                  Ready to start?
                </p>

                <h2 className="mt-4 max-w-3xl text-3xl font-black leading-[0.95] tracking-[-0.055em] text-white sm:text-5xl">
                  Tell me what needs to be improved.
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100/70">
                  We can start with the problem, review the current situation,
                  and determine the right scope of work.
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

/* ================================================================
   PROCESS STEP
================================================================ */

function ProcessStep({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
}) {
  const Icon = step.icon;
  const colors = accentStyles[step.accent];

  return (
    <article className="group relative">

      <div className="flex flex-col overflow-hidden rounded-[1.7rem] border border-white/[0.08] bg-white/[0.025] transition duration-500 hover:border-white/[0.15] hover:bg-white/[0.04] lg:flex-row">

        {/* NUMBER */}

        <div
          className={`flex shrink-0 items-center gap-4 border-b border-white/[0.07] p-6 lg:w-[190px] lg:flex-col lg:items-start lg:justify-center lg:border-b-0 lg:border-r`}
        >

          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl border ${colors.border} ${colors.bg} ${colors.color}`}
          >
            <Icon size={21} />
          </div>

          <div>

            <p className={`text-[9px] font-black uppercase tracking-[0.2em] ${colors.color}`}>
              Step {step.number}
            </p>

            <p className="mt-1 text-xs font-bold text-slate-600">
              {step.label}
            </p>

          </div>

        </div>

        {/* CONTENT */}

        <div className="flex-1 p-7 sm:p-8">

          <div className="grid gap-7 lg:grid-cols-[.8fr_1.2fr]">

            <div>

              <h3 className="text-2xl font-black tracking-[-0.035em] text-white">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                {step.description}
              </p>

            </div>

            <div className="grid gap-2 sm:grid-cols-2">

              {step.points.map((point) => (

                <div
                  key={point}
                  className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-black/10 px-4 py-3"
                >

                  <CheckCircle2
                    size={13}
                    className={`shrink-0 ${colors.color}`}
                  />

                  <span className="text-[10px] font-semibold text-slate-500">
                    {point}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

      {index < steps.length - 1 && (
        <div className="mx-auto hidden h-5 w-px bg-white/[0.07] lg:block" />
      )}

    </article>
  );
}

/* ================================================================
   PRINCIPLE CARD
================================================================ */

function PrincipleCard({
  icon: Icon,
  title,
  text,
  accent,
}: {
  icon: React.ElementType;
  title: string;
  text: string;
  accent: "orange" | "blue" | "cyan" | "pink";
}) {
  const colors = accentStyles[accent];

  return (
    <div
      className={`rounded-[1.5rem] border border-white/[0.08] bg-white/[0.025] p-7 transition hover:bg-white/[0.04] ${colors.border}`}
    >

      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${colors.border} ${colors.bg} ${colors.color}`}
      >
        <Icon size={19} />
      </div>

      <h3 className="mt-6 text-xl font-black text-white">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-500">
        {text}
      </p>

    </div>
  );
}