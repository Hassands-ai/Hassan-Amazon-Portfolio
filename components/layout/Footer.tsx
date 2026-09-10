import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  BrainCircuit,
  ChevronRight,
  Database,
  FileText,
  LineChart,
  Mail,
  MapPin,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Results", href: "/results" },
  { name: "Process", href: "/process" },
  { name: "Skills", href: "/skills" },
  { name: "Experience", href: "/experience" },
  { name: "Contact", href: "/contact" },
];

const amazonServices = [
  "Private Label",
  "Amazon PPC",
  "Amazon SEO",
  "Listing Optimization",
  "Product Research",
  "FBA & Inventory",
  "Wholesale",
  "Online Arbitrage",
];

const ecommercePlatforms = [
  "Amazon",
  "eBay",
  "Walmart",
  "Temu",
  "TikTok Shop",
];

const dataAi = [
  "Data Analytics",
  "Excel",
  "Power BI",
  "Tableau",
  "Data Visualization",
  "AI Solutions",
  "Machine Learning",
  "AI Chatbots",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#04060b] text-white">
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,.10),transparent_28%),radial-gradient(circle_at_85%_70%,rgba(99,102,241,.08),transparent_30%)]" />

      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:64px_64px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* =====================================================
            TOP CTA
        ===================================================== */}

        <div className="border-b border-white/[0.07] py-14 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-blue-300">
                <Sparkles size={12} />
                Let's build something valuable
              </div>

              <h2 className="mt-5 max-w-3xl text-3xl font-black tracking-[-0.035em] sm:text-4xl lg:text-5xl">
                Ready to make your Amazon
                <span className="block text-blue-400">
                  operation smarter?
                </span>
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                Amazon brand management, e-commerce operations and
                data-driven business solutions — built around your actual
                business goals.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-black text-white shadow-[0_12px_35px_rgba(37,99,235,.25)] transition hover:-translate-y-0.5 hover:bg-blue-500"
              >
                Let's Work Together
                <ArrowUpRight
                  size={16}
                  className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/cv"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3.5 text-sm font-bold text-slate-200 transition hover:bg-white/[0.08]"
              >
                <FileText size={15} />
                View CV
              </Link>
            </div>
          </div>
        </div>

        {/* =====================================================
            MAIN FOOTER GRID
        ===================================================== */}

        <div className="grid gap-12 py-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 text-sm font-black shadow-lg shadow-blue-600/20 transition group-hover:-translate-y-0.5">
                HI
              </div>

              <div>
                <div className="text-sm font-black">
                  Hassan Iqbal
                </div>

                <div className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-slate-500">
                  Amazon Brand Manager
                </div>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-500">
              Amazon Private Label and e-commerce growth specialist combining
              hands-on marketplace experience with data analytics and modern
              AI capabilities.
            </p>

            {/* Identity cards */}
            <div className="mt-7 grid max-w-sm grid-cols-2 gap-2">
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                <ShoppingBag size={16} className="text-blue-400" />

                <p className="mt-3 text-[10px] font-black text-white">
                  Amazon First
                </p>

                <p className="mt-1 text-[8px] leading-4 text-slate-600">
                  Private Label & Growth
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                <BrainCircuit size={16} className="text-cyan-400" />

                <p className="mt-3 text-[10px] font-black text-white">
                  Data + AI
                </p>

                <p className="mt-1 text-[8px] leading-4 text-slate-600">
                  Business Intelligence
                </p>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="mb-5 text-[10px] font-black uppercase tracking-[0.18em] text-white">
              Navigation
            </div>

            <div className="grid gap-2">
              {quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between py-1 text-xs font-bold text-slate-500 transition hover:text-white"
                >
                  {item.name}

                  <ChevronRight
                    size={13}
                    className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 group-hover:text-blue-400"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Amazon */}
          <div>
            <div className="mb-5 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-white">
              <ShoppingBag size={13} className="text-orange-400" />
              Amazon Expertise
            </div>

            <div className="grid gap-2">
              {amazonServices.map((service) => (
                <Link
                  key={service}
                  href="/services"
                  className="group flex items-center gap-2 text-xs font-bold text-slate-500 transition hover:text-white"
                >
                  <span className="h-1 w-1 rounded-full bg-slate-700 transition group-hover:bg-blue-400" />

                  {service}
                </Link>
              ))}
            </div>
          </div>

          {/* Data / AI */}
          <div>
            <div className="mb-5 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-white">
              <BrainCircuit size={13} className="text-cyan-400" />
              Data + AI
            </div>

            <div className="grid gap-2">
              {dataAi.map((item) => (
                <Link
                  key={item}
                  href="/skills"
                  className="group flex items-center gap-2 text-xs font-bold text-slate-500 transition hover:text-white"
                >
                  <span className="h-1 w-1 rounded-full bg-slate-700 transition group-hover:bg-cyan-400" />

                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* =====================================================
            MARKETPLACE STRIP
        ===================================================== */}

        <div className="border-y border-white/[0.07] py-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-600">
                Multi-Marketplace Experience
              </p>

              <p className="mt-1 text-xs font-bold text-slate-400">
                Amazon-first expertise with broader e-commerce marketplace
                exposure.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {ecommercePlatforms.map((platform, index) => (
                <span
                  key={platform}
                  className={`rounded-full border px-3 py-1.5 text-[9px] font-black ${
                    index === 0
                      ? "border-orange-400/20 bg-orange-500/10 text-orange-300"
                      : "border-white/[0.08] bg-white/[0.025] text-slate-500"
                  }`}
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* =====================================================
            CONTACT STRIP
        ===================================================== */}

        <div className="grid gap-4 py-8 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
            <Mail size={16} className="text-blue-400" />

            <div>
              <p className="text-[8px] font-black uppercase tracking-[0.14em] text-slate-600">
                Email
              </p>

              <a
                href="mailto:mrhassaniqbal67@gmail.com"
                className="mt-1 block text-xs font-bold text-slate-300 transition hover:text-white"
              >
                mrhassaniqbal67@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
            <MapPin size={16} className="text-blue-400" />

            <div>
              <p className="text-[8px] font-black uppercase tracking-[0.14em] text-slate-600">
                Availability
              </p>

              <p className="mt-1 text-xs font-bold text-slate-300">
                Remote • International Clients
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
            <BarChart3 size={16} className="text-blue-400" />

            <div>
              <p className="text-[8px] font-black uppercase tracking-[0.14em] text-slate-600">
                Focus
              </p>

              <p className="mt-1 text-xs font-bold text-slate-300">
                Amazon • E-commerce • Data • AI
              </p>
            </div>
          </div>
        </div>

        {/* =====================================================
            BOTTOM BAR
        ===================================================== */}

        <div className="flex flex-col gap-4 border-t border-white/[0.07] py-6 text-[10px] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Hassan Iqbal. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy"
              className="transition hover:text-slate-300"
            >
              Privacy
            </Link>

            <Link
              href="/contact"
              className="transition hover:text-slate-300"
            >
              Contact
            </Link>

            <span className="flex items-center gap-1.5 text-slate-500">
              <Database size={11} />
              Data-driven e-commerce
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}