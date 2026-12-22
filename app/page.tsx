import { ArrowRight, Boxes, DollarSign, EyeOff, MousePointerClick, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import MarketplaceGrid from "@/components/MarketplaceGrid";
import SalesChart from "@/components/SalesChart";
import SearchTermSheet from "@/components/SearchTermSheet";
import ServiceTabs from "@/components/ServiceTabs";
import { Aura, CaseCard, Cta, Figure, Head, order } from "@/components/ui";
import { cases } from "@/data/cases";
import { faqs, steps } from "@/data/content";
import { site } from "@/data/site";

const strip = ["Amazon", "Walmart", "eBay", "TikTok Shop", "Temu", "Helium 10", "Jungle Scout", "Keepa", "SellerAmp", "Power BI", "Python"];

const pains = [
  { icon: DollarSign, tone: "or", name: "Ad spend goes up, profit doesn’t", text: "Budget leaks into searches that bring clicks and no orders." },
  { icon: EyeOff, tone: "vi", name: "Good product, nobody finds it", text: "The listing misses the words shoppers actually type." },
  { icon: MousePointerClick, tone: "", name: "Plenty of visits, few sales", text: "Images, price or variations send people to a competitor." },
  { icon: Boxes, tone: "cy", name: "Too much stock, or none", text: "Old units collect fees while your best seller runs out." },
];

const pick = ["amazon-ads-483k", "search-term-triage", "titanium-vs-burger-press"];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="marq" role="group" aria-label="Marketplaces and tools I work with">
        <div className="marq-track">
          {[0, 1].map((n) => (
            <ul key={n} aria-hidden={n === 1}>
              {strip.map((s) => <li key={s}>{s}</li>)}
            </ul>
          ))}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <Head kick="What I do" title="Four ways I help your brand grow" text="Pick the one that sounds like your problem. Most accounts start with one and need a second soon after." />
          <ServiceTabs />
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Head kick="Sound familiar?" title="Most sellers don’t need more ads. They need fewer leaks." />
          <div className="g4">
            {pains.map(({ icon: Icon, ...p }, i) => (
              <div className="card" key={p.name} data-r="" style={order(i)}>
                <span className={`ico ${p.tone}`}><Icon size={24} /></span>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec night">
        <Aura />
        <div className="wrap">
          <Head kick="Results" title={<>Real numbers from <span className="grad">a real account</span></>} text="One Amazon Ads account, 1 January to 23 August 2026." />
          <div className="res">
            <div className="glass" data-r="left">
              <h3 style={{ marginBottom: 14 }}>Ad sales by month</h3>
              <SalesChart />
              <p className="muted" style={{ marginTop: 12, fontSize: "0.95rem" }}>
                Monthly values are read from the console chart, so they are approximate. August is a part month.
              </p>
            </div>
            <div className="kpis" data-r="right">
              <div className="glass"><Figure value="$483,075" label="Ad sales" /></div>
              <div className="glass"><Figure value="16.92%" label="ACoS" /></div>
              <div className="glass"><Figure value="6,965" label="Purchases" /></div>
              <div className="glass"><Figure value="$5.91" label="Sales per ad dollar" /></div>
            </div>
          </div>
          <div className="acts" style={{ marginTop: 32, position: "relative" }}>
            <Link href="/results" className="btn btn-white">See all results <ArrowRight className="go" size={19} /></Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head-row">
            <Head kick="Case studies" title="See how the work was done" />
            <Link href="/case-studies" className="btn btn-soft">All {cases.length} case studies <ArrowRight className="go" size={19} /></Link>
          </div>
          <div className="g3">
            {pick.map((slug, i) => <CaseCard key={slug} item={cases.find((c) => c.slug === slug)!} i={i} />)}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap try">
          <div>
            <Head kick="Try it yourself" title="Which searches would you stop paying for?" text="These are eight real rows from a search term report. Cut a few and watch the ACoS change, then compare your choices with mine." />
          </div>
          <div data-r="right"><SearchTermSheet /></div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div className="photo" data-r="left">
            <Image src="/hassan-outdoor.webp" width={1080} height={1080} alt="Hassan Iqbal outdoors, leaning on a white railing under brick arches" sizes="(max-width: 900px) 460px, 540px" />
          </div>
          <div data-r="right">
            <div className="head" style={{ marginBottom: 20 }}>
              <p className="kick">About me</p>
              <h2>I know the ads and the stockroom</h2>
            </div>
            <div className="prose muted">
              <p>I started in wholesale and arbitrage, where a wrong price costs you the same day. Then came listings and catalog work, then full PPC ownership. Today I lead an operations and PPC team at Treszon.</p>
              <p>So when a campaign struggles, I also check the price, the images and the stock. The cause is often outside the ad account.</p>
            </div>
            <ul className="facts">
              <li><b>5 years</b><span className="muted">in marketplace e-commerce</span></li>
              <li><b>Team Lead</b><span className="muted">Operations and PPC, Treszon</span></li>
              <li><b>MS Data Science</b><span className="muted">University of Lahore</span></li>
              <li><b>Helium 10</b><span className="muted">certified</span></li>
            </ul>
            <div className="acts">
              <Link href="/about" className="btn btn-main">More about me <ArrowRight className="go" size={19} /></Link>
              <a href={site.cv} download className="btn btn-soft">Download CV</a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Head kick="Marketplaces" title="Every platform has its own rules" text="“Hands-on” means I have worked on it. “Playbook” means it is my plan for a launch there." />
          <MarketplaceGrid />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head center kick="How I work" title="From first look to steady improvement" />
          <ol className="steps">
            {steps.map(({ icon: Icon, ...s }, i) => (
              <li className="card" key={s.name} data-r="" style={order(i)}>
                <span className="n" aria-hidden="true">{i + 1}</span>
                <span className={`ico ${s.tone}`}><Icon size={24} /></span>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Head center kick="Questions" title="Before you message me" />
          <div className="faq">
            {faqs.map((f, i) => (
              <details key={f.q} data-r="" style={order(i % 3)} name="faq">
                <summary>{f.q} <Plus size={22} /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
