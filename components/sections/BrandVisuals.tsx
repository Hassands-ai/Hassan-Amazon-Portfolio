"use client";

import React from "react";

type VisualCardProps = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: "orange" | "blue" | "cyan" | "pink";
  children: React.ReactNode;
};

const accentStyles = {
  orange: {
    color: "#f97316",
    soft: "rgba(249, 115, 22, 0.10)",
    border: "rgba(249, 115, 22, 0.20)",
    glow: "rgba(249, 115, 22, 0.18)",
  },

  blue: {
    color: "#2563eb",
    soft: "rgba(37, 99, 235, 0.09)",
    border: "rgba(37, 99, 235, 0.18)",
    glow: "rgba(37, 99, 235, 0.16)",
  },

  cyan: {
    color: "#06b6d4",
    soft: "rgba(6, 182, 212, 0.09)",
    border: "rgba(6, 182, 212, 0.18)",
    glow: "rgba(6, 182, 212, 0.16)",
  },

  pink: {
    color: "#ec4899",
    soft: "rgba(236, 72, 153, 0.09)",
    border: "rgba(236, 72, 153, 0.18)",
    glow: "rgba(236, 72, 153, 0.16)",
  },
};

function VisualCard({
  number,
  eyebrow,
  title,
  description,
  accent,
  children,
}: VisualCardProps) {
  const colors = accentStyles[accent];

  return (
    <article
      className="group relative overflow-hidden rounded-[28px] border bg-white transition-all duration-500 hover:-translate-y-1"
      style={{
        borderColor: colors.border,
        boxShadow: `0 18px 55px ${colors.glow}`,
      }}
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full blur-3xl opacity-60 transition-all duration-500 group-hover:scale-125"
        style={{
          background: colors.glow,
        }}
      />

      {/* Visual */}
      <div className="relative min-h-[310px] overflow-hidden">
        {children}

        <div className="absolute left-5 top-5 z-10">
          <span
            className="inline-flex items-center rounded-full border px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.18em]"
            style={{
              color: colors.color,
              background: colors.soft,
              borderColor: colors.border,
            }}
          >
            {number}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative border-t border-slate-200/80 p-6">
        <p
          className="mb-2 text-[9px] font-extrabold uppercase tracking-[0.2em]"
          style={{ color: colors.color }}
        >
          {eyebrow}
        </p>

        <h3 className="text-xl font-extrabold tracking-[-0.03em] text-slate-950">
          {title}
        </h3>

        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
          {description}
        </p>
      </div>
    </article>
  );
}

/* ============================================================
   LISTING VISUAL
============================================================ */

function ListingVisual() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-blue-50 p-5">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />

      <div className="relative mx-auto mt-10 max-w-[390px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.10)]">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div>
            <p className="text-[7px] font-bold uppercase tracking-[0.18em] text-orange-500">
              Amazon Listing
            </p>

            <p className="mt-1 text-[11px] font-extrabold text-slate-900">
              Product Detail Page
            </p>
          </div>

          <div className="rounded-lg bg-orange-50 px-2 py-1 text-[7px] font-bold text-orange-600">
            OPTIMIZED
          </div>
        </div>

        <div className="grid grid-cols-[0.9fr_1.1fr] gap-3 p-4">
          <div className="flex min-h-[170px] items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-orange-50">
            <div className="relative h-28 w-24 rounded-2xl border border-white bg-white shadow-lg">
              <div className="absolute left-3 right-3 top-4 h-12 rounded-lg bg-gradient-to-br from-orange-200 to-orange-50" />

              <div className="absolute bottom-4 left-3 right-3 space-y-1">
                <div className="h-1.5 w-14 rounded-full bg-slate-200" />
                <div className="h-1.5 w-10 rounded-full bg-slate-100" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <div className="h-2 w-full rounded-full bg-slate-200" />
              <div className="mt-2 h-2 w-10/12 rounded-full bg-slate-100" />
              <div className="mt-2 h-2 w-8/12 rounded-full bg-slate-100" />
            </div>

            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((item) => (
                <span
                  key={item}
                  className="text-[9px] text-orange-400"
                >
                  ★
                </span>
              ))}
            </div>

            <div className="h-7 w-20 rounded-lg bg-slate-950" />

            <div className="rounded-lg border border-orange-100 bg-orange-50 p-2">
              <p className="text-[7px] font-bold uppercase tracking-wider text-orange-600">
                SEO + Conversion
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-slate-100 p-3">
          {["Title", "Images", "Keywords"].map((item) => (
            <div
              key={item}
              className="rounded-lg bg-slate-50 p-2 text-center"
            >
              <p className="text-[7px] font-bold text-slate-500">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   BRAND STORE VISUAL
============================================================ */

function StorefrontVisual() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-5">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />

      <div className="relative mx-auto mt-10 max-w-[390px] overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_18px_50px_rgba(37,99,235,0.12)]">
        <div className="relative h-24 overflow-hidden bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 p-5">
          <div className="absolute right-5 top-4 h-16 w-16 rounded-full bg-white/15 blur-xl" />

          <p className="relative text-[7px] font-bold uppercase tracking-[0.2em] text-blue-100">
            Brand Store
          </p>

          <h4 className="relative mt-2 text-xl font-black tracking-[-0.04em] text-white">
            YOUR BRAND
          </h4>
        </div>

        <div className="grid grid-cols-3 gap-2 p-3">
          {[
            "Featured",
            "Best Sellers",
            "New Arrivals",
          ].map((item, index) => (
            <div
              key={item}
              className="overflow-hidden rounded-lg border border-slate-100 bg-slate-50"
            >
              <div
                className={`h-20 ${
                  index === 0
                    ? "bg-gradient-to-br from-blue-100 to-blue-50"
                    : index === 1
                      ? "bg-gradient-to-br from-cyan-100 to-cyan-50"
                      : "bg-gradient-to-br from-indigo-100 to-white"
                }`}
              />

              <p className="p-2 text-[7px] font-bold text-slate-600">
                {item}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-100 p-3">
          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
            <div>
              <p className="text-[7px] font-bold uppercase tracking-wider text-blue-600">
                Brand Experience
              </p>

              <p className="mt-1 text-[9px] font-extrabold text-slate-900">
                Consistent visual identity
              </p>
            </div>

            <div className="h-8 w-8 rounded-lg bg-blue-600" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   A+ CONTENT VISUAL
============================================================ */

function APlusVisual() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-white to-purple-50 p-5">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(236,72,153,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(236,72,153,0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />

      <div className="relative mx-auto mt-10 max-w-[390px] space-y-3">
        <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-[0_18px_50px_rgba(236,72,153,0.10)]">
          <div className="grid grid-cols-2">
            <div className="flex min-h-[120px] items-center justify-center bg-gradient-to-br from-pink-100 to-purple-100">
              <div className="h-20 w-20 rounded-2xl bg-white shadow-lg" />
            </div>

            <div className="flex flex-col justify-center p-5">
              <p className="text-[7px] font-bold uppercase tracking-[0.18em] text-pink-500">
                A+ Content
              </p>

              <h4 className="mt-2 text-sm font-black text-slate-950">
                Tell the brand story.
              </h4>

              <p className="mt-2 text-[8px] leading-4 text-slate-500">
                Visual storytelling designed to communicate
                value and strengthen customer confidence.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            {
              label: "Story",
              value: "01",
            },
            {
              label: "Benefits",
              value: "02",
            },
            {
              label: "Proof",
              value: "03",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-pink-100 bg-white p-3 shadow-sm"
            >
              <p className="text-[7px] font-bold uppercase tracking-wider text-pink-500">
                {item.label}
              </p>

              <p className="mt-2 text-lg font-black text-slate-900">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   ANALYTICS VISUAL
============================================================ */

function AnalyticsVisual() {
  const bars = [42, 58, 51, 74, 66, 88, 78, 96];

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-white to-blue-50 p-5">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />

      <div className="relative mx-auto mt-10 max-w-[390px] rounded-2xl border border-cyan-100 bg-white p-5 shadow-[0_18px_50px_rgba(6,182,212,0.10)]">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[7px] font-bold uppercase tracking-[0.18em] text-cyan-600">
              Performance Dashboard
            </p>

            <h4 className="mt-1 text-sm font-black text-slate-950">
              Marketplace Growth
            </h4>
          </div>

          <div className="rounded-lg bg-cyan-50 px-2 py-1 text-[7px] font-bold text-cyan-600">
            DATA
          </div>
        </div>

        <div className="mt-6 flex h-36 items-end gap-2">
          {bars.map((height, index) => (
            <div
              key={`${height}-${index}`}
              className="relative flex h-full flex-1 items-end"
            >
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-cyan-500 to-blue-500 transition-all duration-500 group-hover:opacity-80"
                style={{
                  height: `${height}%`,
                }}
              />
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            ["Sales", "+32%"],
            ["ROAS", "4.8x"],
            ["CTR", "+18%"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl bg-slate-50 p-3"
            >
              <p className="text-[7px] font-bold uppercase tracking-wider text-slate-400">
                {label}
              </p>

              <p className="mt-1 text-sm font-black text-slate-950">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   MAIN BRAND VISUALS SECTION
============================================================ */

export default function BrandVisuals() {
  return (
    <section
      id="brand-visuals"
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
    >
      {/* Background decoration */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-[-120px] top-[-100px] h-[360px] w-[360px] rounded-full bg-blue-100/50 blur-3xl" />

        <div className="absolute right-[-120px] top-[180px] h-[320px] w-[320px] rounded-full bg-pink-100/40 blur-3xl" />

        <div className="absolute bottom-[-120px] left-[35%] h-[300px] w-[300px] rounded-full bg-orange-100/35 blur-3xl" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      <div className="relative mx-auto w-[min(1180px,calc(100%-40px))]">
        {/* ========================================================
            HEADER
        ======================================================== */}

        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />

            <span className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-blue-700">
              Brand Visuals
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-black tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-6xl">
            Visual systems built for{" "}
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-pink-500 bg-clip-text text-transparent">
              Amazon brands.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
            From product listings and storefronts to A+ Content
            and performance dashboards, every visual touchpoint
            should communicate the brand clearly and support
            marketplace growth.
          </p>
        </div>

        {/* ========================================================
            BRAND PRINCIPLES
        ======================================================== */}

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              label: "Clarity",
              color: "#2563eb",
            },
            {
              label: "Consistency",
              color: "#06b6d4",
            },
            {
              label: "Conversion",
              color: "#f97316",
            },
            {
              label: "Brand",
              color: "#ec4899",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-4 text-center shadow-sm"
            >
              <span
                className="mx-auto mb-2 block h-2 w-2 rounded-full"
                style={{
                  background: item.color,
                }}
              />

              <span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-slate-600">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* ========================================================
            VISUAL GRID
        ======================================================== */}

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <VisualCard
            number="01"
            eyebrow="Listing Experience"
            title="Amazon Listing Visuals"
            description="Structured product presentation designed to make the offer clear, credible, and easier for shoppers to understand."
            accent="orange"
          >
            <ListingVisual />
          </VisualCard>

          <VisualCard
            number="02"
            eyebrow="Brand Store"
            title="Amazon Storefront Experience"
            description="A cohesive storefront structure that turns individual products into a recognizable and professional brand experience."
            accent="blue"
          >
            <StorefrontVisual />
          </VisualCard>

          <VisualCard
            number="03"
            eyebrow="Brand Storytelling"
            title="A+ Content & EBC"
            description="Visual storytelling that communicates product benefits, brand positioning, and customer value through structured content."
            accent="pink"
          >
            <APlusVisual />
          </VisualCard>

          <VisualCard
            number="04"
            eyebrow="Performance Intelligence"
            title="Data & Performance Visuals"
            description="Clear dashboards and visual reporting that turn marketplace data into understandable business decisions."
            accent="cyan"
          >
            <AnalyticsVisual />
          </VisualCard>
        </div>

        {/* ========================================================
            BOTTOM STATEMENT
        ======================================================== */}

        <div className="mt-10 overflow-hidden rounded-[28px] border border-slate-200 bg-slate-950 p-7 shadow-[0_20px_60px_rgba(15,23,42,0.15)] sm:p-9">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-cyan-400">
                One marketplace. One visual system.
              </p>

              <h3 className="mt-3 text-2xl font-black tracking-[-0.035em] text-white sm:text-3xl">
                Your brand should look consistent from search result to
                storefront to product detail page.
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                {
                  label: "Amazon",
                  color: "#f97316",
                },
                {
                  label: "Creative",
                  color: "#ec4899",
                },
                {
                  label: "Strategy",
                  color: "#2563eb",
                },
                {
                  label: "Analytics",
                  color: "#06b6d4",
                },
              ].map((item) => (
                <span
                  key={item.label}
                  className="rounded-full border px-3 py-2 text-[8px] font-extrabold uppercase tracking-[0.15em]"
                  style={{
                    color: item.color,
                    borderColor: `${item.color}55`,
                    background: `${item.color}12`,
                  }}
                >
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}