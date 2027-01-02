import { ArrowRight, BriefcaseBusiness, Download, Globe, MessageCircle, Package, Route } from "lucide-react";
import Link from "next/link";
import Deck from "@/components/Deck";
import Terrain from "@/components/Terrain";
import Trust from "@/components/Trust";
import { Aura, Cta, Figure, Head, order, Stack } from "@/components/ui";
import { cases } from "@/data/all";
import { markets, site, stats, wa } from "@/data/site";

const strip = ["Helium 10", "Alibaba", "1688", "Amazon Ads", "Seller Central", "Jungle Scout", "Keepa", "SellerAmp", "Brand Analytics", "Power BI", "Python", "Pandas", "Google Sheets"];

const top = [
  { slug: "usa-account-1-47m", skill: "USA account", value: "$1.47M", label: "sales in 2026, up 85%" },
  { slug: "uk-store-q4", skill: "UK store" },
  { slug: "us-store-second-half", skill: "US store", value: "$46.6K", label: "in six months, daily sales up 42% in Q4" },
].map(({ slug, ...rest }) => ({ ...rest, item: cases.find((c) => c.slug === slug)! }));

const doors = [
  { icon: Package, level: "research", href: "/services", name: "Build a private label", text: "Product hunting, Alibaba and 1688 sourcing, listings and launch.", go: "See services" },
  { icon: Route, level: "advertising", href: "/process", name: "See how I decide", text: "Five real decisions, and what the numbers said each time.", go: "See my process" },
  { icon: Globe, level: "listings", href: "/marketplaces", name: "Sell on more platforms", text: "Walmart, eBay, Noon, Shopify, TikTok Shop and Temu.", go: "See marketplaces" },
  { icon: BriefcaseBusiness, level: "data", href: "/experience", name: "Check my background", text: "Five years from wholesale buying to leading a PPC team.", go: "See experience" },
];

export default function Home() {
  return (
    <>
      <section className="me ink">
        <Aura />
        <Terrain />
        <div className="wrap me-grid">
          <div>
            <p className="pill rise"><span className="dot" /> Available for freelance work</p>
            <h1>
              <span className="hello rise" style={order(1)}>Hassan Iqbal</span>
              <span className="offer rise" style={order(2)}>I build and grow Amazon brands that sell.</span>
            </h1>
            <p className="lead rise" style={order(3)}>
              Product hunting, sourcing, listings and PPC, with a master’s in Data Science behind every decision.
            </p>
            <div className="acts rise" style={order(4)}>
              <a href={wa()} className="btn btn-main"><MessageCircle size={19} /> Send me your product link</a>
              <a href="#sales" className="btn btn-soft">See my results</a>
              <a href={site.cv} download className="more cv-link"><Download size={18} /> CV</a>
            </div>
          </div>
          <div className="rise" style={order(3)}><Deck /></div>
        </div>
        <div className="wrap">
          <div className="facts-row">
            {stats.map((s, i) => <div key={s.label} data-r="" style={order(i)}><Figure value={s.value} label={s.label} /></div>)}
          </div>
          <p className="where">{markets.join("  /  ")}</p>
        </div>
      </section>

      <div className="marq" role="group" aria-label="Tools I use">
        <div className="marq-track">
          {[0, 1].map((n) => <ul key={n} aria-hidden={n === 1}>{strip.map((s) => <li key={s}>{s}</li>)}</ul>)}
        </div>
      </div>

      <section className="sec alt" id="sales">
        <div className="wrap">
          <div className="head-row">
            <Head title="Stores I have grown and run" text="Each panel opens the full story and its Amazon screens." />
            <Link href="/case-studies" className="btn btn-soft">All {cases.length} case studies <ArrowRight className="go" size={19} /></Link>
          </div>
          <Stack items={top} />
        </div>
      </section>

      <Trust />

      <section className="sec alt">
        <div className="wrap">
          <Head title="Where would you like to go next?" />
          <div className="doors">
            {doors.map(({ icon: Icon, ...d }, i) => (
              <Link key={d.href} href={d.href} className={`lv-${d.level}`} data-r="" style={order(i)}>
                <Icon size={30} strokeWidth={1.7} /><h3>{d.name}</h3><p>{d.text}</p><span className="more">{d.go} <ArrowRight size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
