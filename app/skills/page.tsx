import { BarChart3, Boxes, FileText, Languages, Megaphone, Search, Store, Wrench } from "lucide-react";
import Shots from "@/components/Shots";
import { screens } from "@/data/all";
import { CodeSide } from "@/components/Sides";
import type { Metadata } from "next";
import { Cta, Head, order, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Skills", description: "PPC, listing, operations and data skills, plus the tools behind them." };

const groups = [
  { icon: Search, tone: "or", name: "Product and sourcing", items: ["Product hunting", "Market gap finding", "Alibaba", "1688", "Supplier negotiation", "Product development", "Private label", "White label", "Micro private label"] },
  { icon: Megaphone, tone: "or", name: "Advertising", items: ["Sponsored Products", "Sponsored Brands and video", "Sponsored Display", "Search term harvesting", "Negative keywords", "Bids and placements", "Dayparting", "Launch and ranking", "Brand defense"] },
  { icon: FileText, tone: "", name: "Listings and catalog", items: ["Listing SEO", "Backend keywords", "A+ Content", "Brand Stores", "Flat files", "Bulk uploads", "Variation fixes", "Suppressed listings", "Amazon Custom"] },
  { icon: Boxes, tone: "gr", name: "Operations", items: ["FBA and FBM", "Demand forecasting", "Restock planning", "Shipment creation", "Landed cost", "Supplier sourcing", "Account health"] },
  { icon: BarChart3, tone: "vi", name: "Data analysis", items: ["Python", "Pandas", "Power BI", "Excel", "Google Sheets", "Machine learning", "Brand Analytics", "Search Query Performance", "SKU profitability"] },
  { icon: Wrench, tone: "cy", name: "Tools", items: ["Helium 10 (certified)", "Cerebro", "Magnet", "Adtomic", "Jungle Scout", "Keepa", "SellerAmp", "Seller Central", "Amazon Ads Console"] },
  { icon: Languages, tone: "", name: "People", items: ["Team leadership", "Intern training", "Client reporting", "Supplier negotiation", "English, professional", "Urdu, native"] },
  { icon: Store, tone: "co", name: "Marketplaces", items: ["Amazon", "Walmart", "eBay", "Noon", "Shopify", "TikTok Shop", "Temu"] },
];

export default function Skills() {
  return (
    <>
      <PageHero side={<CodeSide />} title={<>Marketplace skills <span className="grad">with a data edge.</span></>} text="What I use to run ads, fix listings, plan stock and explain the numbers." />
      <section className="sec alt">
        <div className="wrap g3">
          {groups.map(({ icon: Icon, ...g }, i) => (
            <div className="card" key={g.name} data-r="" style={order(i % 3)}><span className={`ico ${g.tone}`}><Icon size={24} /></span><h3>{g.name}</h3><ul className="tags">{g.items.map((t) => <li key={t}>{t}</li>)}</ul></div>
          ))}
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head title="The same skills, in real files" text="Catalog work, variations, product research and restock planning." />
          <Shots wall images={screens("flat-file", "live-variations", "research-burger-press", "inventory-plan")} />
        </div>
      </section>
      <Cta title="Need one of these skills?" text="Tell me the task. It can be a single job or the whole account." />
    </>
  );
}
