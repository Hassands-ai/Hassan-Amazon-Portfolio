import type { Metadata } from "next";
import Link from "next/link";
import SalesChart from "@/components/SalesChart";
import { Aura, CaseCard, Cta, Figure, Head, order, PageHero } from "@/components/ui";
import { cases } from "@/data/all";

export const metadata: Metadata = { title: "Results", description: "Amazon Ads, TACoS and inventory results with the evidence behind each number." };

const tiles = [
  ["+85%", "sales growth on a USA account, to $1.47M", "usa-account-1-47m"],
  ["6.45", "ROAS on a titanium cutting board in December", "titanium-cutting-board-ppc"],
  ["4.23", "ROAS across two products on Amazon UK", "uk-ppc-two-products"],
  ["13.3%", "conversion rate on a new UK account", "uk-launch-six-months"],
  ["7.72%", "TACoS over six months, with 79% of sales organic", "acos-vs-tacos"],
  ["70%", "of reviewed ad spend traced to searches with no orders", "search-term-triage"],
  ["759", "units of aged stock found across 12 SKUs", "aged-inventory"],
  ["101", "missing units caught on one FBA shipment", "shipment-reconciliation"],
];

export default function Results() {
  return (
    <>
      <PageHero title={<>Results you can <span className="grad">check for yourself.</span></>} text="Every number here links to the case study it came from, with the screenshot or the sums shown." />
      <section className="sec night">
        <Aura />
        <div className="wrap">
          <Head kick="Amazon Ads account, 1 January to 23 August 2026" title="$483K in ad sales on $81.7K of spend" />
          <div className="res">
            <div className="glass" data-r="left"><h3 style={{ marginBottom: 14 }}>Ad sales by month</h3><SalesChart /><p className="muted" style={{ marginTop: 12, fontSize: "0.95rem" }}>Monthly values are read from the console chart, so they are approximate. August is a part month.</p></div>
            <div className="kpis" data-r="right">
              <div className="glass"><Figure value="$483,075" label="Ad sales" /></div><div className="glass"><Figure value="16.92%" label="ACoS" /></div>
              <div className="glass"><Figure value="6,965" label="Purchases" /></div><div className="glass"><Figure value="$11.74" label="Ad cost per purchase" /></div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head title="More findings" />
          <div className="g4">
            {tiles.map(([v, l, s], i) => <Link href={`/case-studies/${s}`} className="card" key={s} data-r="" style={order(i)}><Figure value={v} label={l} /></Link>)}
          </div>
        </div>
      </section>
      <section className="sec alt">
        <div className="wrap">
          <Head title="The work behind them" />
          <div className="g3">{cases.slice(0, 3).map((c, i) => <CaseCard key={c.slug} item={c} i={i} />)}</div>
        </div>
      </section>
      <Cta />
    </>
  );
}
