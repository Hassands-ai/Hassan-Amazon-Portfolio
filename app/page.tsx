import { ArrowRight, Download, MessageCircle, Plus } from "lucide-react";
import Link from "next/link";
import Badge from "@/components/Badge";
import ContactForm from "@/components/ContactForm";
import Deck from "@/components/Deck";
import Desk from "@/components/Desk";
import MarketplaceGrid from "@/components/MarketplaceGrid";
import SalesChart from "@/components/SalesChart";
import SearchTermSheet from "@/components/SearchTermSheet";
import Terrain from "@/components/Terrain";
import { Aura, Figure, Head, order, Stack } from "@/components/ui";
import { cases } from "@/data/all";
import { faqs, steps } from "@/data/content";
import { site, stats } from "@/data/site";

const strip = ["Helium 10", "Amazon Ads", "Seller Central", "Jungle Scout", "Keepa", "SellerAmp", "Brand Analytics", "Power BI", "Python", "Pandas", "Google Sheets"];

const path = [
  { year: "2022", role: "Wholesale and arbitrage", place: "Sonet Expedite", learned: "Pricing, sourcing and the Buy Box, with real stock at risk." },
  { year: "2023", role: "Listings and catalog", place: "Worth IT Solutions", learned: "What makes a listing rank, and what breaks a variation." },
  { year: "2024", role: "PPC and brand growth", place: "Attar Mist LLC", learned: "Running ads, launches and FBA for one brand, end to end." },
  { year: "2026", role: "Team Lead, Operations and PPC", place: "Treszon", learned: "Leading people, while finishing my MS in Data Science." },
];

const flow = ["Search term report", "Cleaned in Python", "Scale, watch or cut", "New bids and negatives", "Weekly report to you"];

const projects = [
  { slug: "usa-account-1-47m", skill: "Account growth" },
  { slug: "titanium-cutting-board-ppc", skill: "Private label PPC" },
  { slug: "amazon-ads-483k", skill: "Amazon PPC" },
  { slug: "titanium-vs-burger-press", skill: "Product hunting" },
  { slug: "color-size-variations", skill: "Listings" },
  { slug: "aged-inventory", skill: "Stock and FBA" },
  { slug: "forecasting-and-ai-prototypes", skill: "Data science" },
].map(({ slug, skill }) => ({ skill, item: cases.find((c) => c.slug === slug)! }));

/** Key phrases carry the color of the skill they belong to. */
const statement: [string, string?][] = [
  ["A product wins when"], ["the right shopper finds it,", "k1"], ["trusts the page,", "k2"], ["and you still", ""], ["earn on the sale.", "k3"],
  ["I work on all three, and I let the data settle the argument."],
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
              <span className="hello rise" style={order(1)}>Hi, I’m</span>
              <span className="grad rise" style={order(2)}>Hassan Iqbal</span>
            </h1>
            <p className="me-line rise" style={order(3)}>I find, launch and grow private label products on Amazon.</p>
            <p className="lead rise" style={order(4)}>
              Product hunting, sourcing, listings and PPC, with a master’s in Data Science behind the decisions.
              You work with me directly, from the first message to the weekly report.
            </p>
            <div className="acts rise" style={order(5)}>
              <a href={`https://wa.me/${site.whatsapp}`} className="btn btn-main"><MessageCircle size={19} /> Message me</a>
              <a href={site.cv} download className="btn btn-soft"><Download size={19} /> Download CV</a>
            </div>
          </div>
          <div className="rise" style={order(4)}><Deck /></div>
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

      <section className="sec">
        <div className="wrap">
          <p className="lit">
            {statement.flatMap(([t, k], n) => t.split(" ").map((w, i) => <span key={`${n}-${i}`} className={k}>{w} </span>))}
          </p>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <Head title="Look over my shoulder" text="These are my own working files, not stock pictures. Pick a skill and I’ll show you the part that mattered." />
          <div data-r=""><Desk /></div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="head-row">
            <Head title="Projects I’m proud of" text="What was wrong, what I decided and what the numbers said." />
            <Link href="/case-studies" className="btn btn-soft">All {cases.length} case studies <ArrowRight className="go" size={19} /></Link>
          </div>
          <Stack items={projects} />
        </div>
      </section>

      <section className="sec night lv-advertising" data-level="advertising">
        <Aura />
        <div className="wrap">
          <Head title="How one account grew" text="Amazon Ads, 1 January to 23 August 2026, and the routine I follow every week." />
          <div className="res">
            <div className="glass" data-r="left">
              <h3 style={{ marginBottom: 14 }}>Ad sales by month</h3>
              <SalesChart />
              <p className="muted" style={{ marginTop: 12, fontSize: "0.95rem" }}>Monthly values are read from the console chart, so they are approximate. August is a part month.</p>
            </div>
            <div className="kpis" data-r="right">
              <div className="glass"><Figure value="$483,075" label="Ad sales" /></div>
              <div className="glass"><Figure value="$81,739" label="Ad spend" /></div>
              <div className="glass"><Figure value="16.92%" label="ACoS" /></div>
              <div className="glass"><Figure value="$11.74" label="Ad cost per purchase" /></div>
            </div>
          </div>
          <ol className="flow" data-r="">
            {flow.map((f, i) => <li key={f} style={order(i)}><b>{i + 1}</b><span>{f}</span></li>)}
          </ol>
          <div className="acts" style={{ marginTop: 36, position: "relative" }}>
            <Link href="/results" className="btn btn-white">See all results <ArrowRight className="go" size={19} /></Link>
          </div>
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

      <section className="sec alt lv-advertising" data-level="advertising">
        <div className="wrap try">
          <Head title="Think like me for a minute" text="Eight real rows from one of my search term reports. Cut the ones you would stop paying for, then compare with what I cut." />
          <div data-r="right"><SearchTermSheet /></div>
        </div>
      </section>

      <section className="sec lv-listings" data-level="listings">
        <div className="wrap">
          <Head title="Where I can sell your product" text="“Hands-on” means I have worked on the platform. “Playbook” means it is my plan for a launch there." />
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
