"use client";

import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Mail,
  MessageCircle,
  MessageSquare,
  Send,
  Sparkles,
} from "lucide-react";

const contactOptions = [
  {
    icon: BriefcaseBusiness,
    title: "Amazon Projects",
    description:
      "Listing optimization, PPC, product research, catalog, FBA, inventory, and marketplace support.",
    accent: "orange",
  },
  {
    icon: MessageSquare,
    title: "Freelance / VA Support",
    description:
      "Ongoing or project-based Amazon Seller Central support for brands, agencies, and sellers.",
    accent: "blue",
  },
  {
    icon: Sparkles,
    title: "E-commerce Collaboration",
    description:
      "Discuss an e-commerce workflow, marketplace project, research task, or long-term collaboration.",
    accent: "cyan",
  },
];

const expectations = [
  "Briefly describe your product or brand",
  "Tell me which Amazon marketplace you operate in",
  "Explain the main challenge or task",
  "Mention whether you need one-time or ongoing support",
];

const accentStyles: Record<
  string,
  {
    color: string;
    bg: string;
    border: string;
  }
> = {
  orange: {
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-400/20",
  },
  blue: {
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-400/20",
  },
  cyan: {
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-400/20",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060a11] text-white">
      {/* ============================================================
          HERO
      ============================================================ */}

      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-600/[0.10] blur-[140px]" />

        <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-orange-500/[0.07] blur-[140px]" />

        <div className="pointer-events-none absolute bottom-[-250px] left-[40%] h-[500px] w-[500px] rounded-full bg-cyan-500/[0.05] blur-[140px]" />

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
          <div className="grid gap-12 lg:grid-cols-[1fr_.72fr] lg:items-center">
            {/* HERO COPY */}

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2">
                <Send size={12} className="text-blue-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.22em] text-blue-300">
                  Let&apos;s Work Together
                </span>
              </div>

              <h1 className="mt-7 text-[clamp(3rem,7vw,6.3rem)] font-black leading-[0.87] tracking-[-0.07em]">
                Have an Amazon
                <span className="block bg-gradient-to-r from-orange-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  project in mind?
                </span>
              </h1>

              <p className="mt-8 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
                Whether you need help with Amazon operations, PPC, listings,
                product research, catalog management, or ongoing marketplace
                support, tell me what you are working on.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "Amazon Services",
                  "Freelance Support",
                  "Virtual Assistant",
                  "Long-Term Collaboration",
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

            {/* DIRECT CONTACT CARD */}

            <div className="rounded-[2rem] border border-white/[0.08] bg-[#0b111a] p-6 shadow-[0_30px_80px_rgba(0,0,0,.25)] sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-500/10 text-orange-400">
                <Mail size={21} />
              </div>

              <p className="mt-7 text-[9px] font-black uppercase tracking-[0.2em] text-orange-400">
                Direct contact
              </p>

              <h2 className="mt-2 text-2xl font-black tracking-[-0.035em] text-white">
                Start with a message.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                Choose your preferred contact method and send the project
                details. I can then understand your requirements and discuss
                the next step.
              </p>

              {/* EMAIL */}

              <a
                href="mailto:mrhassaniqbal67@gmail.com"
                className="mt-7 flex items-center gap-3 rounded-xl border border-orange-400/15 bg-orange-500/[0.05] p-4 transition hover:border-orange-400/30 hover:bg-orange-500/[0.08]"
              >
                <Mail
                  size={17}
                  className="shrink-0 text-orange-400"
                />

                <div className="min-w-0">
                  <p className="text-[8px] font-black uppercase tracking-[0.18em] text-orange-400">
                    Email
                  </p>

                  <span className="mt-1 block break-all text-xs font-bold text-slate-300">
                    mrhassaniqbal67@gmail.com
                  </span>
                </div>
              </a>

              {/* WHATSAPP */}

              <a
                href="https://wa.me/923206759926"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-3 rounded-xl border border-emerald-400/15 bg-emerald-500/[0.05] p-4 transition hover:border-emerald-400/30 hover:bg-emerald-500/[0.08]"
              >
                <MessageCircle
                  size={17}
                  className="shrink-0 text-emerald-400"
                />

                <div className="min-w-0">
                  <p className="text-[8px] font-black uppercase tracking-[0.18em] text-emerald-400">
                    WhatsApp
                  </p>

                  <span className="mt-1 block text-xs font-bold text-slate-300">
                    +92 320 6759926
                  </span>
                </div>

                <ExternalLink
                  size={13}
                  className="ml-auto shrink-0 text-slate-600"
                />
              </a>

              <a
                href="mailto:mrhassaniqbal67@gmail.com?subject=Amazon%20Project%20Inquiry"
                className="group mt-3 flex h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 text-sm font-black text-white transition hover:bg-orange-400"
              >
                Send Project Inquiry

                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CONTACT OPTIONS
      ============================================================ */}

      <section className="bg-[#080d15]">
        <div className="mx-auto max-w-[1250px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="mb-14 max-w-3xl">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
              What can we discuss?
            </p>

            <h2 className="mt-5 text-4xl font-black leading-[0.92] tracking-[-0.055em] sm:text-5xl">
              Tell me where
              <span className="block text-blue-400">
                you need support.
              </span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {contactOptions.map((item) => {
              const Icon = item.icon;
              const colors = accentStyles[item.accent];

              return (
                <div
                  key={item.title}
                  className={`group rounded-[1.7rem] border border-white/[0.08] bg-white/[0.025] p-7 transition duration-500 hover:-translate-y-1 ${colors.border}`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${colors.border} ${colors.bg} ${colors.color}`}
                  >
                    <Icon size={21} />
                  </div>

                  <h3 className="mt-7 text-xl font-black tracking-[-0.03em] text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          WHAT TO INCLUDE
      ============================================================ */}

      <section className="border-y border-white/[0.07] bg-[#060a11]">
        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-400">
                <MessageSquare size={21} />
              </div>

              <p className="mt-7 text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
                Make the first message useful
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl">
                A few details help me understand your project faster.
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-500">
                You do not need to prepare a long brief. A short description
                covering the following points is enough to start the
                conversation.
              </p>
            </div>

            <div className="space-y-3">
              {expectations.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-[9px] font-black text-cyan-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-xs font-semibold leading-6 text-slate-400">
                    {item}
                  </span>

                  <CheckCircle2
                    size={14}
                    className="ml-auto shrink-0 text-cyan-400/70"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CONTACT METHODS
      ============================================================ */}

      <section className="bg-[#080d15]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="mb-12 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
              Connect with me
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-[-0.05em] text-white sm:text-5xl">
              Choose your preferred channel.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">
              For project inquiries, WhatsApp and email are the fastest ways
              to reach me. You can also connect through my professional and
              social profiles.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* EMAIL */}

            <a
              href="mailto:mrhassaniqbal67@gmail.com"
              className="group rounded-[1.7rem] border border-orange-400/15 bg-orange-500/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-400/35"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-500/10 text-orange-400">
                  <Mail size={19} />
                </div>

                <ArrowRight
                  size={16}
                  className="text-slate-700 transition group-hover:translate-x-1 group-hover:text-orange-400"
                />
              </div>

              <p className="mt-6 text-[9px] font-black uppercase tracking-[0.2em] text-orange-400">
                Email
              </p>

              <h3 className="mt-2 break-all text-sm font-black text-white">
                mrhassaniqbal67@gmail.com
              </h3>

              <p className="mt-3 text-[11px] leading-6 text-slate-600">
                Project inquiries and detailed requirements.
              </p>
            </a>

            {/* WHATSAPP */}

            <a
              href="https://wa.me/923206759926"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[1.7rem] border border-emerald-400/15 bg-emerald-500/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/35"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-400">
                  <MessageCircle size={19} />
                </div>

                <ExternalLink
                  size={16}
                  className="text-slate-700 transition group-hover:text-emerald-400"
                />
              </div>

              <p className="mt-6 text-[9px] font-black uppercase tracking-[0.2em] text-emerald-400">
                WhatsApp
              </p>

              <h3 className="mt-2 text-sm font-black text-white">
                +92 320 6759926
              </h3>

              <p className="mt-3 text-[11px] leading-6 text-slate-600">
                Direct messaging for quick project discussions.
              </p>
            </a>

            {/* LINKEDIN */}

            <a
              href="https://www.linkedin.com/in/hassan-iqbal-153346297/"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[1.7rem] border border-blue-400/15 bg-blue-500/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/35"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
                  <ExternalLink size={19} />
                </div>

                <ExternalLink
                  size={16}
                  className="text-slate-700 transition group-hover:text-blue-400"
                />
              </div>

              <p className="mt-6 text-[9px] font-black uppercase tracking-[0.2em] text-blue-400">
                LinkedIn
              </p>

              <h3 className="mt-2 text-sm font-black text-white">
                Hassan Iqbal
              </h3>

              <p className="mt-3 text-[11px] leading-6 text-slate-600">
                Professional profile, experience, and career updates.
              </p>
            </a>

            {/* FACEBOOK */}

            <a
              href="https://www.facebook.com/profile.php?id=100027642795925"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[1.7rem] border border-cyan-400/15 bg-cyan-500/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/35"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-400">
                  <ExternalLink size={19} />
                </div>

                <ExternalLink
                  size={16}
                  className="text-slate-700 transition group-hover:text-cyan-400"
                />
              </div>

              <p className="mt-6 text-[9px] font-black uppercase tracking-[0.2em] text-cyan-400">
                Facebook
              </p>

              <h3 className="mt-2 text-sm font-black text-white">
                Hassan Iqbal
              </h3>

              <p className="mt-3 text-[11px] leading-6 text-slate-600">
                Social profile and professional updates.
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================
          AVAILABILITY
      ============================================================ */}

      <section className="border-y border-white/[0.07] bg-[#060a11]">
        <div className="mx-auto max-w-[950px] px-5 py-16 text-center sm:px-8 lg:py-20">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-400">
            <Clock3 size={20} />
          </div>

          <p className="mt-6 text-[10px] font-black uppercase tracking-[0.25em] text-emerald-400">
            Professional availability
          </p>

          <h2 className="mt-4 text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl">
            Open to relevant Amazon &amp; e-commerce opportunities.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">
            Available for project-based work, ongoing Amazon VA support,
            marketplace operations, and suitable e-commerce collaborations.
          </p>
        </div>
      </section>

      {/* ============================================================
          FINAL CTA
      ============================================================ */}

      <section className="bg-[#060a11]">
        <div className="mx-auto max-w-[1250px] px-5 py-16 sm:px-8 lg:py-24">
          <div className="relative overflow-hidden rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-7 py-12 shadow-[0_30px_80px_rgba(37,99,235,.18)] sm:px-10 lg:px-14 lg:py-16">
            <div className="absolute right-[-120px] top-[-150px] h-[400px] w-[400px] rounded-full bg-cyan-400/15 blur-[100px]" />

            <div className="absolute bottom-[-180px] left-[-100px] h-[350px] w-[350px] rounded-full bg-pink-500/10 blur-[100px]" />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.22em] text-blue-100">
                  Start the conversation
                </p>

                <h2 className="mt-4 max-w-3xl text-3xl font-black leading-[0.95] tracking-[-0.055em] text-white sm:text-5xl">
                  Your next Amazon project can start with one message.
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100/70">
                  Send your requirements through email or WhatsApp and
                  let&apos;s discuss the right approach.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://wa.me/923206759926"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-black text-blue-700 transition hover:-translate-y-1 hover:bg-slate-100"
                >
                  WhatsApp Me

                  <MessageCircle
                    size={16}
                    className="transition-transform group-hover:scale-110"
                  />
                </a>

                <a
                  href="mailto:mrhassaniqbal67@gmail.com?subject=Amazon%20Project%20Inquiry"
                  className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 text-sm font-black text-white transition hover:-translate-y-1 hover:bg-white/15"
                >
                  Send Email

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}