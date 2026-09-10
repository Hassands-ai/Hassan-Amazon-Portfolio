import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Hassan Iqbal | Amazon Brand Manager",
  description:
    "Hassan Iqbal — Amazon Brand Manager and E-commerce Professional specializing in Amazon marketplace operations, listings, PPC, product research, FBA, analytics, and data-driven growth.",
};

const exploreLinks = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Case Studies", "/case-studies"],
  ["Results", "/results"],
  ["Experience", "/experience"],
];

const workLinks = [
  ["Services", "/services"],
  ["Process", "/process"],
  ["Skills", "/skills"],
  ["CV", "/cv"],
  ["Contact", "/contact"],
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="dark"
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        {/* =====================================================
            GLOBAL NAVBAR
        ===================================================== */}

        <Navbar />

        {/* =====================================================
            MAIN CONTENT
        ===================================================== */}

        <main className="min-h-[calc(100vh-82px)]">
          {children}
        </main>

        {/* =====================================================
            GLOBAL FOOTER
        ===================================================== */}

        <footer className="relative overflow-hidden border-t border-slate-200 bg-[#0b1220] text-white">
          {/* Decorative glow */}

          <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-[1380px] px-6 py-16 lg:px-10">
            <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">

              {/* =================================================
                  BRAND
              ================================================= */}

              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-black text-white">
                    HI
                  </div>

                  <div>
                    <div className="text-sm font-extrabold">
                      Hassan Iqbal
                    </div>

                    <div className="text-[8px] font-bold uppercase tracking-[0.2em] text-slate-500">
                      Amazon Brand Manager
                    </div>
                  </div>
                </div>

                <p className="mt-6 max-w-lg text-sm leading-7 text-slate-400">
                  Helping Amazon and e-commerce brands improve marketplace
                  performance through strategy, execution, optimization, and
                  data-driven decision-making.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Amazon",
                    "E-Commerce",
                    "Data-Driven",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* =================================================
                  EXPLORE
              ================================================= */}

              <div>
                <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white">
                  Explore
                </h3>

                <div className="mt-5 space-y-3">
                  {exploreLinks.map(([label, href]) => (
                    <Link
                      key={href}
                      href={href}
                      className="block text-xs text-slate-400 transition hover:translate-x-1 hover:text-white"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* =================================================
                  WORK WITH ME
              ================================================= */}

              <div>
                <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white">
                  Work With Me
                </h3>

                <div className="mt-5 space-y-3">
                  {workLinks.map(([label, href]) => (
                    <Link
                      key={href}
                      href={href}
                      className="block text-xs text-slate-400 transition hover:translate-x-1 hover:text-white"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* =================================================
                BOTTOM
            ================================================= */}

            <div className="mt-14 flex flex-col gap-4 border-t border-slate-800 pt-6 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <span>
                © {new Date().getFullYear()} Hassan Iqbal.
                All rights reserved.
              </span>

              <span>
                Amazon • E-Commerce • Analytics • Growth
              </span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}