"use client";

import { ArrowRight, BarChart3, FileText, Megaphone, PackageSearch, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const tabs = [
  {
    icon: Megaphone, tone: "", name: "PPC and growth", sub: "Ads that pay for themselves",
    title: "Less wasted spend. More budget on what sells.",
    text: "I rebuild campaigns around proven search terms, cut the ones that only collect clicks, and set bids from each product’s break-even point.",
    opts: ["Sponsored Products, Brands, Display", "Search term mining", "Negative keywords", "Bids and placements", "Launch campaigns", "ACoS and TACoS control"],
    proof: "$483K in ad sales at 16.92% ACoS", href: "/case-studies/amazon-ads-483k",
  },
  {
    icon: FileText, tone: "or", name: "Listing optimization", sub: "Pages that rank and convert",
    title: "Listings written for how shoppers search.",
    text: "Keyword research by intent, clear copy, and the flat file work that keeps colors and sizes together on one page.",
    opts: ["Titles and bullets", "Backend keywords", "A+ Content", "Flat files and variations", "Suppressed listing fixes", "Brand Stores"],
    proof: "28 color and size variations uploaded with zero errors", href: "/case-studies/color-size-variations",
  },
  {
    icon: PackageSearch, tone: "cy", name: "Product research", sub: "Decide before you invest",
    title: "Know the demand, the rivals and the margin first.",
    text: "Every idea gets the same scorecard, so you compare products on evidence instead of a feeling.",
    opts: ["Demand and trends", "Competitor analysis", "Landed cost and margin", "Review gap check", "Supplier sourcing", "Launch planning"],
    proof: "Two products, one scorecard, a clear winner", href: "/case-studies/titanium-vs-burger-press",
  },
  {
    icon: BarChart3, tone: "vi", name: "Operations and analytics", sub: "Stock and numbers under control",
    title: "Stock that moves and reports you can act on.",
    text: "FBA planning, aged stock reviews and reporting backed by a master’s in Data Science.",
    opts: ["FBA and shipments", "Restock planning", "Aged inventory", "Business reports", "SKU profitability", "Python and Power BI"],
    proof: "759 units of aged stock found across 12 SKUs", href: "/case-studies/aged-inventory",
  },
];

export default function ServiceTabs() {
  const [on, setOn] = useState(0);
  const t = tabs[on];
  return (
    <div className="tabs" data-r="">
      <div className="tablist" role="tablist" aria-label="Services" aria-orientation="vertical"
        onKeyDown={(e) => {
          const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          const n = (on + d + tabs.length) % tabs.length;
          setOn(n);
          document.getElementById(`tab-${n}`)?.focus();
        }}
      >
        {tabs.map(({ icon: Icon, ...s }, i) => (
          <button key={s.name} id={`tab-${i}`} role="tab" aria-selected={i === on} aria-controls="tab-panel" tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)}>
            <span className={`ico ${s.tone}`}><Icon size={24} /></span>
            <span>
              <strong>{s.name}</strong>
              <span className="muted">{s.sub}</span>
            </span>
            <ArrowRight size={20} />
          </button>
        ))}
      </div>
      <div className="panel" key={on} id="tab-panel" role="tabpanel" aria-labelledby={`tab-${on}`}>
        <h3>{t.title}</h3>
        <p>{t.text}</p>
        <ul className="opts">{t.opts.map((o) => <li key={o}>{o}</li>)}</ul>
        <p className="proof"><TrendingUp size={22} /> {t.proof}</p>
        <Link href={t.href} className="btn btn-main">See the case study <ArrowRight className="go" size={19} /></Link>
      </div>
    </div>
  );
}
