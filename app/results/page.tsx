import type { Metadata } from "next";
import Link from "next/link";
import Trust from "@/components/Trust";
import Growth from "@/components/Growth";
import { Aura, CaseCard, Cta, Figure, Head, order, PageHero } from "@/components/ui";
import Shots from "@/components/Shots";
import { cases } from "@/data/all";

export const metadata: Metadata = { title: "Results", description: "Amazon sales, ads, account health and inventory results with the evidence behind each number." };

const ads = [
  ["Titanium board, USA", "1 to 23 Dec", "$762", "$4,909", "6.45", "15.51%", "titanium-cutting-board-ppc"],
  ["Large account, USA", "1 Jan to 23 Aug", "$81,739", "$483,075", "5.91", "16.92%", "amazon-ads-483k"],
  ["Two products, UK", "Feb to Dec", "£2,375", "£10,040", "4.23", "23.65%", "uk-ppc-two-products"],
  ["42 portfolios, USA", "1 Oct to 26 Dec", "$2,698", "$9,339", "3.46", "28.90%", "us-ads-42-portfolios"],
];

const tiles = [
  ["6.45", "ROAS on a titanium cutting board in December", "titanium-cutting-board-ppc"],
  ["4.23", "ROAS across two products on Amazon UK", "uk-ppc-two-products"],
  ["13.3%", "conversion rate on a new UK account", "uk-launch-six-months"],
  ["70%", "of reviewed ad spend traced to searches with no orders", "search-term-triage"],
  ["759", "units of aged stock found across 12 SKUs", "aged-inventory"],
  ["101", "missing units caught on one FBA shipment", "shipment-reconciliation"],
];

export default function Results() {
  return (
    <>
      <PageHero side={<Shots images={[{ src: "/work/ads-console-2026.webp", w: 1740, h: 904, alt: "Amazon Ads console for 1 January to 23 August 2026 showing $483,075 in ad sales at 16.92% ACoS", caption: "Amazon Ads: $483K at 16.92% ACoS", detail: undefined }]} />} title={<>Results you can <span className="grad">check for yourself.</span></>} text="Every number here links to the case study it came from, with the screenshot or the sums shown." />
      <section className="sec night">
        <Aura />
        <div className="wrap">
          <Head kick="Amazon US account, 1 January to 16 December 2026" title="$1.47M in sales, up 85% in a year" />
          <Growth />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head title="Ad accounts, compared" text="Spend, sales and return from each Amazon Ads screen." />
          <div className="tablewrap" data-r="">
            <table className="compare num">
              <thead><tr><th scope="col">Account</th><th scope="col">Period in 2026</th><th scope="col">Ad spend</th><th scope="col">Ad sales</th><th scope="col">ROAS</th><th scope="col">ACoS</th><th scope="col">Story</th></tr></thead>
              <tbody>{ads.map(([name, when, spend, sales, roas, acos, slug], i) => <tr key={slug}><th scope="row">{name}</th><td>{when}</td><td>{spend}</td><td>{sales}</td><td className={i === 0 ? "best" : undefined}>{roas}</td><td className={i === 0 ? "best" : undefined}>{acos}</td><td><Link href={`/case-studies/${slug}`}>Read</Link></td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>
      <Trust alt />
      <section className="sec alt">
        <div className="wrap">
          <Head title="More findings" />
          <div className="g3">
            {tiles.map(([v, l, s], i) => <Link href={`/case-studies/${s}`} className="card" key={s} data-r="" style={order(i)}><Figure value={v} label={l} /></Link>)}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head title="The work behind them" />
          <div className="g3">{cases.slice(0, 3).map((c, i) => <CaseCard key={c.slug} item={c} i={i} />)}</div>
        </div>
      </section>
      <Cta title="Want results you can check too?" text="Send me your product link and I’ll tell you which number I would work on first." />
    </>
  );
}
