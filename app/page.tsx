import { ArrowRight, Baby, BookOpen, Boxes, Check, CookingPot, DollarSign, EyeOff, Flame, MessageCircle, MousePointerClick, Plus, Scissors, X } from "lucide-react";
import Link from "next/link";
import { AdWall } from "@/components/Ads";
import ContactForm from "@/components/ContactForm";
import MarketplaceGrid from "@/components/MarketplaceGrid";
import RankStage from "@/components/RankStage";
import SalesChart from "@/components/SalesChart";
import SearchTermSheet from "@/components/SearchTermSheet";
import ServiceTabs from "@/components/ServiceTabs";
import { Aura, CaseCard, Cta, Figure, Head, order } from "@/components/ui";
import { cases } from "@/data/all";
import { faqs, steps } from "@/data/content";
import { site, stats } from "@/data/site";

const strip = ["Amazon", "Walmart", "eBay", "TikTok Shop", "Temu", "Helium 10", "Jungle Scout", "Keepa", "SellerAmp", "Power BI", "Python"];

const pains = [
  { icon: DollarSign, tone: "or", name: "Ad spend goes up, profit doesn’t", text: "Budget leaks into searches that bring clicks and no orders." },
  { icon: EyeOff, tone: "vi", name: "Good product, nobody finds it", text: "The listing misses the words shoppers actually type." },
  { icon: MousePointerClick, tone: "", name: "Plenty of visits, few sales", text: "Images, price or variations send people to a competitor." },
  { icon: Boxes, tone: "cy", name: "Too much stock, or none", text: "Old units collect fees while your best seller runs out." },
];

const flow = ["Search term report", "Cleaned in Python", "Scale, watch or cut", "New bids and negatives", "Weekly report to you"];

const niches = [
  { icon: Flame, tone: "or", name: "Home fragrance", text: "Incense burners, bakhoor and perfume mists" },
  { icon: Scissors, tone: "vi", name: "Fabric and crafts", text: "Velvet, glitter and lace, sold by the yard" },
  { icon: CookingPot, tone: "gr", name: "Kitchen", text: "Titanium cutting boards and cooking tools" },
  { icon: Baby, tone: "cy", name: "Baby and pet", text: "Retractable gates and magnetic blocks" },
  { icon: BookOpen, tone: "", name: "Books", text: "Puzzle and activity books for children" },
];

const versus = [
  ["One ACoS target for the whole account", "A break-even ACoS for each product"],
  ["Cuts bids when a week looks bad", "Checks price, images and stock first"],
  ["Sends a dashboard link", "Sends a short report that says what to do next"],
  ["Looks at ads only", "Looks at ads, listings and inventory together"],
  ["Judges tests by eye", "Checks that a result is not just luck"],
];

const pick = ["amazon-ads-483k", "search-term-triage", "titanium-vs-burger-press", "aged-inventory", "walmart-listing-score", "ebay-ad-mix"];

export default function Home() {
  return (
    <>
      <section className="hero2">
        <Aura />
        <div className="wrap">
          <p className="pill rise"><span className="dot" /> Available for clients worldwide</p>
          <h1>
            <span className="kicker rise" style={order(1)}>Rank higher. Waste less. Sell more.</span>
            <span className="grad rise" style={order(2)}>Amazon ads and listings that turn searches into sales.</span>
          </h1>
          <p className="lead rise" style={order(3)}>
            I’m Hassan Iqbal, a marketplace specialist with a Data Science background. I run PPC, listings and
            inventory for brands on <strong>Amazon, Walmart, eBay, TikTok Shop and Temu.</strong>
          </p>
          <div className="acts rise" style={order(4)}>
            <a href={`https://wa.me/${site.whatsapp}`} className="btn btn-main"><MessageCircle size={19} /> Message on WhatsApp</a>
            <Link href="/case-studies" className="btn btn-soft">See {cases.length} case studies <ArrowRight className="go" size={19} /></Link>
          </div>
          <div className="stage2 rise" style={order(5)}>
            <div className="s-side left" data-drift="0.06">
              <div className="metric"><span>Ad sales, Jan to Aug 2026</span><b>$483,075</b><svg viewBox="0 0 200 60" aria-hidden="true"><path className="spark" pathLength="1" d="M4 54 32 48 60 38 88 28 116 12 144 8 172 18 196 28" /></svg></div>
              <div className="metric hot"><span>ACoS</span><b>16.92%</b></div>
            </div>
            <RankStage />
            <div className="s-side right" data-drift="-0.06">
              <div className="metric dark"><span>Purchases from ads</span><b>6,965</b><div className="eq" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div></div>
              <div className="metric mint"><span>Sales per ad dollar</span><b>$5.91</b></div>
            </div>
          </div>
          <div className="stats">
            {stats.map((s, i) => <div key={s.label} data-r="" style={order(i)}><Figure value={s.value} label={s.label} /></div>)}
          </div>
        </div>
      </section>

      <div className="marq" role="group" aria-label="Marketplaces and tools I work with">
        <div className="marq-track">
          {[0, 1].map((n) => <ul key={n} aria-hidden={n === 1}>{strip.map((s) => <li key={s}>{s}</li>)}</ul>)}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <Head kick="What do you need?" title="Four ways I grow your marketplace sales" text="Pick where you are stuck. Most accounts start with one and need a second soon after." />
          <ServiceTabs />
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Head kick="Sound familiar?" title="Most sellers don’t need more ads. They need fewer leaks." />
          <div className="g4">
            {pains.map(({ icon: Icon, ...p }, i) => (
              <div className="card tilt" key={p.name} data-r="" style={order(i)}><span className={`ico ${p.tone}`}><Icon size={24} /></span><h3>{p.name}</h3><p>{p.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head-row">
            <Head kick="Case studies" title="The problem, the decision, the numbers" />
            <Link href="/case-studies" className="btn btn-soft">View all {cases.length} <ArrowRight className="go" size={19} /></Link>
          </div>
          <div className="g3">{pick.map((slug, i) => <CaseCard key={slug} item={cases.find((c) => c.slug === slug)!} i={i % 3} />)}</div>
          <p className="muted" style={{ marginTop: 26 }}>“Client work” uses real account data. “Sample project” is a modelled example, not a client result.</p>
        </div>
      </section>

      <section className="sec night">
        <Aura />
        <div className="wrap">
          <Head kick="Data at work" title="Every bid change starts with evidence" text="One Amazon Ads account, 1 January to 23 August 2026, and the routine behind it." />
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

      <section className="sec wall-sec">
        <div className="wrap">
          <Head center kick="Ad concepts" title="Ads that stop the scroll" text="Sample creatives with one clear promise each. The products and brands are made up for this page." />
        </div>
        <AdWall />
      </section>

      <section className="sec alt">
        <div className="wrap try">
          <div>
            <Head kick="Try it yourself" title="Which searches would you stop paying for?" text="These are eight real rows from a search term report. Cut a few, watch the ACoS change, then compare your choices with mine." />
          </div>
          <div data-r="right"><SearchTermSheet /></div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head kick="Marketplaces" title="Every platform has its own rules" text="“Hands-on” means I have worked on it. “Playbook” means it is my plan for a launch there." />
          <MarketplaceGrid />
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Head kick="Categories" title="Products I already know" />
          <div className="niches">
            {niches.map(({ icon: Icon, ...n }, i) => (
              <div className="card tilt" key={n.name} data-r="zoom" style={order(i)}><span className={`ico ${n.tone}`}><Icon size={24} /></span><h3>{n.name}</h3><p>{n.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head center kick="How I work" title="From first look to steady growth in four steps" />
          <ol className="steps">
            {steps.map(({ icon: Icon, ...s }, i) => (
              <li className="card tilt" key={s.name} data-r="" style={order(i)}><span className="n" aria-hidden="true">{i + 1}</span><span className={`ico ${s.tone}`}><Icon size={24} /></span><h3>{s.name}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Head center kick="Why work with me" title="What you get that a bid tool can’t give you" />
          <table className="versus" data-r="">
            <thead><tr><th scope="col">The usual way</th><th scope="col">Working with me</th></tr></thead>
            <tbody>{versus.map(([a, b]) => <tr key={a}><td><span><X size={19} strokeWidth={3} />{a}</span></td><td><span><Check size={19} strokeWidth={3} />{b}</span></td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head center kick="Questions" title="Before you message me" />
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
            <Head kick="Start here" title="Tell me what you sell" text="A product link and one sentence about the problem is enough. Your message opens in WhatsApp or email, ready to send." />
          </div>
          <div className="panel" data-r="right"><ContactForm /></div>
        </div>
      </section>

      <Cta />
    </>
  );
}
