import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
  MessageCircle,
  Search,
  Target,
  TrendingUp,
} from "lucide-react";

type PageClosingProps = {
  variant?: "home" | "case-studies";
};

const homeSteps = [
  {
    number: "01",
    icon: Target,
    title: "Understand",
    description:
      "Start with the marketplace challenge, business objective, and required scope.",
  },
  {
    number: "02",
    icon: Search,
    title: "Plan",
    description:
      "Review the available information and identify the right execution path.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Execute",
    description:
      "Turn the agreed strategy into structured Amazon and e-commerce actions.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Improve",
    description:
      "Review the work, identify opportunities, and keep the next action visible.",
  },
];

const caseStudySteps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Context",
    description:
      "Define the business situation, objective, and problem being addressed.",
  },
  {
    number: "02",
    icon: Search,
    title: "Analysis",
    description:
      "Review listings, keywords, advertising, operations, or available business data.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Execution",
    description:
      "Apply a structured approach based on the requirements and available evidence.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Evidence",
    description:
      "Present relevant work samples clearly so the process and execution are easy to understand.",
  },
];

export default function PageClosing({
  variant = "home",
}: PageClosingProps) {
  const isCaseStudies = variant === "case-studies";

  const steps = isCaseStudies ? caseStudySteps : homeSteps;

  return (
    <section
      className={
        isCaseStudies
          ? "relative overflow-hidden border-t border-white/10 bg-[#070b12] py-20 sm:py-24 lg:py-28"
          : "relative overflow-hidden border-t border-slate-200 bg-white py-20 sm:py-24 lg:py-28"
      }
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* ---------------------------------------------------------
            WORKFLOW / EVIDENCE CARD
        --------------------------------------------------------- */}

        <div
          className={
            isCaseStudies
              ? "relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111720] p-7 shadow-[0_25px_80px_rgba(0,0,0,0.28)] sm:p-10 lg:p-12"
              : "relative overflow-hidden rounded-[32px] border border-slate-200 bg-slate-50 p-7 shadow-[0_25px_70px_rgba(15,23,42,0.08)] sm:p-10 lg:p-12"
          }
        >
          {/* subtle decorative glow */}
          <div
            className={
              isCaseStudies
                ? "pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl"
                : "pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"
            }
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            {/* LEFT */}
            <div>
              <p
                className={
                  isCaseStudies
                    ? "text-[10px] font-black uppercase tracking-[0.24em] text-blue-400"
                    : "text-[10px] font-black uppercase tracking-[0.24em] text-blue-600"
                }
              >
                {isCaseStudies
                  ? "How the work is presented"
                  : "How I work"}
              </p>

              <h2
                className={
                  isCaseStudies
                    ? "mt-5 max-w-[650px] text-[clamp(2.3rem,4vw,4.5rem)] font-black leading-[0.92] tracking-[-0.055em] text-white"
                    : "mt-5 max-w-[650px] text-[clamp(2.3rem,4vw,4.5rem)] font-black leading-[0.92] tracking-[-0.055em] text-slate-950"
                }
              >
                {isCaseStudies ? (
                  <>
                    Clear context.
                    <br />
                    <span className="text-blue-500">
                      Structured execution.
                    </span>
                  </>
                ) : (
                  <>
                    From challenge
                    <br />
                    <span className="text-blue-600">
                      to practical action.
                    </span>
                  </>
                )}
              </h2>

              <p
                className={
                  isCaseStudies
                    ? "mt-6 max-w-[620px] text-sm leading-7 text-slate-400 sm:text-base"
                    : "mt-6 max-w-[620px] text-sm leading-7 text-slate-600 sm:text-base"
                }
              >
                {isCaseStudies
                  ? "Each project is organized around the problem, analysis, execution, and available evidence so the work is easy to understand without exposing confidential client information."
                  : "Good marketplace work starts with understanding the problem, defining the right scope, executing carefully, and keeping the next improvement visible."}
              </p>

              <div className="mt-7 space-y-3">
                {(
                  isCaseStudies
                    ? [
                        "Clear project context",
                        "Structured analysis and execution",
                        "Real visual evidence where available",
                        "Professional presentation without confidential data",
                      ]
                    : [
                        "Understand the business objective",
                        "Confirm the required scope",
                        "Execute the agreed work",
                        "Review findings and next actions",
                      ]
                ).map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={17}
                      className={
                        isCaseStudies
                          ? "mt-0.5 shrink-0 text-blue-400"
                          : "mt-0.5 shrink-0 text-blue-600"
                      }
                    />

                    <span
                      className={
                        isCaseStudies
                          ? "text-sm font-medium text-slate-300"
                          : "text-sm font-medium text-slate-700"
                      }
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — STEP GRID */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className={
                      isCaseStudies
                        ? "group min-h-[155px] rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-white/[0.04]"
                        : "group min-h-[155px] rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                    }
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={
                          isCaseStudies
                            ? "text-[9px] font-black tracking-[0.18em] text-blue-400"
                            : "text-[9px] font-black tracking-[0.18em] text-blue-600"
                        }
                      >
                        {step.number}
                      </span>

                      <Icon
                        size={18}
                        className={
                          isCaseStudies
                            ? "text-slate-500 transition group-hover:text-blue-400"
                            : "text-slate-400 transition group-hover:text-blue-600"
                        }
                      />
                    </div>

                    <h3
                      className={
                        isCaseStudies
                          ? "mt-7 text-base font-black text-white"
                          : "mt-7 text-base font-black text-slate-950"
                      }
                    >
                      {step.title}
                    </h3>

                    <p
                      className={
                        isCaseStudies
                          ? "mt-2 text-xs leading-5 text-slate-500"
                          : "mt-2 text-xs leading-5 text-slate-500"
                      }
                    >
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------------
            CTA
        --------------------------------------------------------- */}

        <div
          className={
            isCaseStudies
              ? "relative mt-8 overflow-hidden rounded-[32px] border border-blue-400/30 bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-600 p-8 shadow-[0_25px_70px_rgba(37,99,235,0.18)] sm:p-10 lg:p-12"
              : "relative mt-8 overflow-hidden rounded-[32px] border border-blue-500/20 bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-600 p-8 shadow-[0_25px_70px_rgba(37,99,235,0.18)] sm:p-10 lg:p-12"
          }
        >
          {/* decorative glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[760px]">
              <p className="text-[10px] font-black uppercase tracking-[0.24em] text-blue-100">
                Ready to start?
              </p>

              <h2 className="mt-4 text-[clamp(2.3rem,4.2vw,4.6rem)] font-black leading-[0.9] tracking-[-0.055em] text-white">
                {isCaseStudies ? (
                  <>
                    Need similar
                    <br />
                    Amazon support?
                  </>
                ) : (
                  <>
                    Have an Amazon
                    <br />
                    challenge in mind?
                  </>
                )}
              </h2>

              <p className="mt-5 max-w-[650px] text-sm leading-6 text-blue-100 sm:text-base">
                {isCaseStudies
                  ? "Let's discuss the business problem, required scope, and the type of support that would be most useful."
                  : "We can start with the problem, review the current situation, and determine the right scope of work."}
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-xs font-black text-slate-950 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Start a conversation
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}