"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  FileSpreadsheet,
  LayoutDashboard,
  Search,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    title: "Amazon PPC Campaign Management",
    description:
      "Amazon PPC campaign structure, keyword targeting, bid optimization, search term analysis, and performance monitoring for Private Label brands.",
    image: "/images/portfolio/ppc-dashboard.png",
    category: "Amazon PPC",
    icon: BarChart3,
  },
  {
    title: "Amazon Listing Optimization",
    description:
      "SEO-focused Amazon listing optimization covering titles, bullet points, backend search terms, product descriptions, and conversion-focused content.",
    image: "/images/portfolio/listing-optimization.jpg",
    category: "Amazon SEO",
    icon: Search,
  },
  {
    title: "Keyword Research & Market Analysis",
    description:
      "Keyword research and competitor analysis to identify high-value search terms, ranking opportunities, and product positioning strategies.",
    image: "/images/portfolio/keyword-research.png",
    category: "Keyword Research",
    icon: Search,
  },
  {
    title: "Amazon A+ Content / EBC",
    description:
      "Enhanced Brand Content and A+ Content planning designed to strengthen brand storytelling, product education, and conversion.",
    image: "/images/portfolio/a-plus-content.png",
    category: "A+ Content",
    icon: Sparkles,
  },
  {
    title: "Amazon Flat File Management",
    description:
      "Catalog and variation management using Amazon flat files for bulk listing updates, product information management, and catalog operations.",
    image: "/images/portfolio/flatfile.png",
    category: "Catalog Management",
    icon: FileSpreadsheet,
  },
  {
    title: "Inventory & FBA Management",
    description:
      "Inventory monitoring, FBA planning, shipment preparation, stock-level analysis, and replenishment planning to reduce stockout risk.",
    image: "/images/portfolio/inventory-dashboard.png",
    category: "FBA & Inventory",
    icon: LayoutDashboard,
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-white py-24 sm:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-indigo-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <ShoppingBag className="h-4 w-4" />

            Real Amazon Work
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            My Amazon Portfolio
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            A selection of Amazon Seller Central work covering PPC,
            SEO, listing optimization, A+ Content, catalog management,
            keyword research, and inventory operations.
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-80px",
                }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -8,
                }}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-slate-900/10"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-slate-950/0 transition duration-300 group-hover:bg-slate-950/20" />

                  {/* Category */}
                  <div className="absolute left-4 top-4">
                    <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-lg backdrop-blur">
                      {project.category}
                    </span>
                  </div>

                  {/* View icon */}
                  <div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white text-slate-900 opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-950">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600">
                    Amazon Seller Central

                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-3xl text-center"
        >
          <p className="text-sm font-medium text-slate-500">
            From product research and launch strategy to PPC,
            listing optimization, inventory, and ongoing brand
            management — I work across the Amazon Private Label
            lifecycle.
          </p>
        </motion.div>
      </div>
    </section>
  );
}