import { ArrowRight, Download, MessageCircle, Plus, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Badge from "@/components/Badge";
import ContactForm from "@/components/ContactForm";
import Deck from "@/components/Deck";
import Desk from "@/components/Desk";
import Fix from "@/components/Fix";
import Growth from "@/components/Growth";
import MarketplaceGrid from "@/components/MarketplaceGrid";
import Terrain from "@/components/Terrain";
import Trust from "@/components/Trust";
import { Aura, Figure, Head, order, Stack, Ticks } from "@/components/ui";
import { cases } from "@/data/all";
import { faqs, steps } from "@/data/content";
import { markets, site, stats, wa } from "@/data/site";

const strip = ["Helium 10", "Alibaba", "1688", "Amazon Ads", "Seller Central", "Jungle Scout", "Keepa", "SellerAmp", "Brand Analytics", "Power BI", "Python", "Pandas", "Google Sheets"];

const path = [
  { year: "2022", role: "Wholesale and arbitrage", place: "Sonet Expedite", learned: "Pricing, sourcing and the Buy Box, with real stock at risk." },
  { year: "2023", role: "Listings and catalog", place: "Worth IT Solutions", learned: "What makes a listing rank, and what breaks a variation." },
  { year: "2024", role: "PPC and brand growth", place: "Attar Mist LLC", learned: "Running ads, launches and FBA for one brand, end to end." },
  { year: "2026", role: "Team Lead, Operations and PPC", place: "Treszon", learned: "Leading people, while finishing my MS in Data Science." },
];

const flow = ["Search term report", "Cleaned in Python", "Scale, watch or cut", "New bids and negatives", "Weekly report to you"];

const top = [
  { slug: "usa-account-1-47m", skill: "USA account", value: "$1.47M", label: "sales in 2026, up 85%" },
  { slug: "amazon-ads-483k", skill: "Amazon PPC", value: "$483K", label: "ad sales at 16.92% ACoS" },
  { slug: "uk-store-q4", skill: "UK store" },
  { slug: "us-store-second-half", skill: "US store", value: "$46.6K", label: "in six months, daily sales up 42% in Q4" },
  { slug: "uk-launch-six-months", skill: "New UK account" },
].map(({ slug, ...rest }) => ({ ...rest, item: cases.find((c) => c.slug === slug)! }));

const craft = [
  { name: "Product hunting", level: "research", text: "Every idea goes through the same scorecard, so a product is chosen on numbers and not on a feeling. Weak ideas stop here, before they cost you stock.", checks: ["Monthly search demand and trend", "Selling price and room for ads", "Revenue spread across the top ten"], get: "A clear yes or no on each idea, with the reasons." },
  { name: "Finding the gap", level: "data", text: "Demand alone is not enough. I look for what current sellers have missed: a size, a feature, a price point or a buyer nobody is speaking to.", checks: ["New sellers winning with few reviews", "Repeated complaints in reviews", "Weak images, titles and keywords"], get: "One specific reason a shopper would pick your product." },
  { name: "Product development", level: "listings", text: "The gap becomes a better product. I turn buyer complaints into a written brief the factory can follow, then test the sample against it.", checks: ["Material, size and finish", "Packaging and what is in the box", "Compliance for the country of sale"], get: "A specification sheet and an approved sample." },
  { name: "Sourcing on Alibaba and 1688", level: "operations", text: "1688 shows prices inside China, and Alibaba suppliers are set up for export. I use both, then compare factories on the full cost of reaching the warehouse.", checks: ["Supplier history and certificates", "Minimum order and lead time", "Landed cost with freight and duty"], get: "A supplier shortlist and a landed cost sheet." },
];

const models = [
  { name: "Private label", level: "research", fit: "You want a brand that is hard to copy", text: "Your own product, improved from the reviews of its rivals, made to your specification." },
  { name: "White label", level: "listings", fit: "You want to be live quickly", text: "A product the factory already makes, sold under your brand with your packaging and listing." },
  { name: "Micro private label", level: "advertising", fit: "You want to test before you commit", text: "A small first order with light branding. Real sales decide whether it earns a bigger one." },
];

export default function Home() {
  return (
    <>
      <section className="me">
        <Aura />
        <Terrain />
        <div className="wrap me-grid">
          <div>
            <p className="pill rise"><span className="dot" /> Available for freelance work</p>
            <h1>
              <span className="hello rise" style={order(1)}>Hi, I’m Hassan Iqbal.</span>
              <span className="offer rise" style={order(2)}>I build and grow Amazon brands that sell.</span>
            </h1>
            <p className="lead rise" style={order(4)}>
              Product hunting, Alibaba and 1688 sourcing, listings and PPC, with a master’s in Data Science behind the decisions.
              I currently manage 15+ accounts in five markets.
            </p>
            <ul className="markets rise" style={order(4)} aria-label="Markets I manage accounts in">{markets.map((m) => <li key={m}>{m}</li>)}</ul>
            <div className="acts rise" style={order(5)}>
              <a href={wa()} className="btn btn-main"><MessageCircle size={19} /> Send me your product link</a>
              <a href="#sales" className="btn btn-soft">See my results</a>
              <a href={site.cv} download className="more cv-link"><Download size={18} /> CV</a>
            </div>
          </div>
          <div className="rise" style={order(4)}>
            <Deck />
            <ul className="hero-proof">
              <li><span className="stars" aria-hidden="true">★★★★★</span><b>4.8 / 5</b> from 954 buyers on a USA account I manage</li>
              <li><ShieldCheck size={22} /><b>0.26%</b> order defect rate on a UK account</li>
            </ul>
          </div>
        </div>
        <div className="wrap stats">
          {stats.map((s, i) => <div key={s.label} data-r="" style={order(i)}><Figure value={s.value} label={s.label} /></div>)}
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
            <Head title="Sales I can show you" text="Five results, each with the Amazon screen behind it." />
            <Link href="/case-studies" className="btn btn-soft">All {cases.length} case studies <ArrowRight className="go" size={19} /></Link>
          </div>
          <Stack items={top} />
        </div>
      </section>

      <Trust />

      <section className="sec alt">
        <div className="wrap">
          <Head title="What is holding your sales back?" text="Pick the closest one. You will see where I would start." />
          <Fix />
        </div>
      </section>

      <section className="sec lv-research" data-level="research">
        <div className="wrap">
          <Head title="Everything a private label needs, from one person" text="I find the product, find the gap, improve it and source it. Then I sell it." />
          <ol className="craft">
            {craft.map((c, i) => (
              <li key={c.name} className={`lv-${c.level}`} data-r="">
                <span className="craft-n num" aria-hidden="true">{i + 1}</span>
                <div><h3>{c.name}</h3><p className="muted">{c.text}</p></div>
                <div><h4>What I check</h4><Ticks items={c.checks} /></div>
                <div className="craft-get"><h4>What you get</h4><p>{c.get}</p></div>
              </li>
            ))}
          </ol>
          <div className="models">
            {models.map((m, i) => (
              <div key={m.name} className={`lv-${m.level}`} data-r="" style={order(i)}><h3>{m.name}</h3><p className="fit">{m.fit}</p><p className="muted">{m.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec night lv-advertising" data-level="advertising">
        <Aura />
        <div className="wrap">
          <Head title="How one account grew to $1.47M" text="Amazon USA in 2026, and the routine I follow every week." />
          <Growth />
          <ol className="flow" data-r="">
            {flow.map((f, i) => <li key={f} style={order(i)}><b>{i + 1}</b><span>{f}</span></li>)}
          </ol>
          <div className="acts" style={{ marginTop: 36, position: "relative" }}>
            <Link href="/case-studies/usa-account-1-47m" className="btn btn-white">See the screenshots <ArrowRight className="go" size={19} /></Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head title="Look over my shoulder" text="These are my own working files. Pick a skill and I’ll show you the part that mattered." />
          <div data-r=""><Desk /></div>
        </div>
      </section>

      <section className="sec lv-research" data-level="research">
        <div className="wrap about-me">
          <div data-r="left"><Badge /></div>
          <div>
            <Head title="Five years, four jobs, one direction" text="I started by buying stock with thin margins, so I still check the cost before I admire the sales. Every step since has added a piece of the same skill: growing a product from nothing." />
            <ol className="path">
              {path.map((p, i) => (
                <li key={p.year} data-r="right" style={order(i)}><b className="num">{p.year}</b><div><h3>{p.role}</h3><p className="where">{p.place}</p><p className="muted">{p.learned}</p></div></li>
              ))}
            </ol>
            <div className="acts" style={{ marginTop: 30 }}><Link href="/about" className="btn btn-soft">More about me <ArrowRight className="go" size={19} /></Link></div>
          </div>
        </div>
      </section>

      <section className="sec lv-listings" data-level="listings">
        <div className="wrap">
          <Head title="Where I can sell your product" text="I have worked hands-on with all seven. Open one to see what I change there." />
          <MarketplaceGrid />
        </div>
      </section>

      <section className="sec alt lv-data" data-level="data">
        <div className="wrap">
          <Head title="What working with me is like" />
          <ol className="steps">
            {steps.map(({ icon: Icon, ...s }, i) => (
              <li className="card tilt" key={s.name} data-r="" style={order(i)}><span className="n" aria-hidden="true">{i + 1}</span><span className={`ico ${s.tone}`}><Icon size={24} /></span><h3>{s.name}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head center title="Before you message me" />
          <div className="faq">
            {faqs.map((f, i) => (
              <details key={f.q} data-r="" style={order(i % 3)} name="faq"><summary>{f.q} <Plus size={22} /></summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap split flip" style={{ alignItems: "center" }}>
          <div>
            <Head title="Tell me what you sell" text="A product link and one sentence about the problem is enough. I read every message myself." />
            <p className="sign big-sign" aria-hidden="true">Hassan Iqbal</p>
          </div>
          <div className="panel" data-r="right"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
