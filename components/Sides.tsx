import { ArrowRight, FileText, Handshake, Megaphone, Rocket, Search } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { cases } from "@/data/all";
import { steps } from "@/data/content";
import { marketplaces } from "@/data/marketplaces";

/** One opening panel per page, so no two pages start with the same thing. */
const v = (o: Record<string, string | number>) => o as CSSProperties;

const proof = [
  ["$1.47M", "sales in one USA account, 2026", "usa-account-1-47m", "advertising"],
  ["16.92%", "ACoS on $483K of ad sales", "amazon-ads-483k", "listings"],
  ["4.8 / 5", "seller rating from 954 US buyers", "seller-feedback", "research"],
  ["0.26%", "order defect rate, limit 1%", "account-health", "operations"],
];

/** About */
export function ProofSide() {
  return (
    <ul className="proofs">
      {proof.map(([n, l, s, lv]) => (
        <li key={s} className={`lv-${lv}`}><Link href={`/case-studies/${s}`}><b className="num">{n}</b><span>{l}</span><ArrowRight size={18} /></Link></li>
      ))}
    </ul>
  );
}

const road = [
  { icon: Search, lv: "research", name: "Hunt", text: "Find demand with a gap" },
  { icon: Handshake, lv: "operations", name: "Source", text: "Alibaba, 1688, landed cost" },
  { icon: FileText, lv: "listings", name: "List", text: "Keywords, images, A+ Content" },
  { icon: Rocket, lv: "scale", name: "Launch", text: "Stock, reviews and first rank" },
  { icon: Megaphone, lv: "advertising", name: "Grow", text: "PPC judged on margin" },
];

/** Services */
export function RoadSide() {
  return (
    <ol className="side road">
      {road.map(({ icon: Icon, ...r }, i) => <li key={r.name} className={`lv-${r.lv}`} style={v({ "--i": i })}><span><Icon size={21} /></span><b>{r.name}</b><p>{r.text}</p></li>)}
    </ol>
  );
}

/** Case studies: how many there are in each area. */
export function AreaSide() {
  const areas = [["Advertising", "Ads and PPC"], ["Operations", "Stores and operations"], ["Listings", "Listings"], ["Research", "Product research"], ["Data", "Data science"]]
    .map(([a, name]) => ({ a, name, n: cases.filter((c) => c.area === a).length }))
    .filter((x) => x.n);
  return (
    <div className="side areas">
      <h2>What is inside</h2>
      <ul>
        {areas.map((x, i) => <li key={x.a} className={`lv-${x.a.toLowerCase()}`} style={v({ "--i": i })}><b>{x.name}</b><p aria-hidden="true">{Array.from({ length: x.n }, (_, k) => <i key={k} style={v({ "--k": k })} />)}</p><span className="num">{x.n}</span></li>)}
      </ul>
    </div>
  );
}

/** One marketplace: a way across to the others. */
export function OtherSide({ slug }: { slug: string }) {
  return (
    <nav className="side others" aria-label="Other marketplaces">
      <h2>I also sell on</h2>
      <ul>{marketplaces.filter((m) => m.slug !== slug).map((m) => <li key={m.slug}><Link href={`/marketplaces/${m.slug}`}>{m.name} <ArrowRight size={18} /></Link></li>)}</ul>
    </nav>
  );
}

const roles: [string, string, number, string][] = [["Wholesale and arbitrage", "2022 to 2023", 14, "research"], ["Listings and catalog", "2023 to 2024", 16, "listings"], ["PPC and brand growth", "2024 to 2026", 19, "advertising"], ["Team lead", "Since April 2026", 9, "data"]];

/** Experience: the share of five years spent in each role. */
export function RingSide() {
  return (
    <div className="side ring">
      <svg viewBox="0 0 200 200" role="img" aria-label="Five years split across wholesale, listings, PPC and team leadership">
        {roles.map(([name, , len, lv], i) => {
          const at = roles.slice(0, i).reduce((s, r) => s + r[2], 0);
          return <circle key={name} className={`lv-${lv}`} cx="100" cy="100" r="80" pathLength="58" strokeDasharray={`${len - 0.9} 58`} strokeDashoffset={-at} style={v({ "--i": i, "--len": len })} />;
        })}
        <text x="100" y="106" textAnchor="middle" className="ring-n">5</text><text x="100" y="130" textAnchor="middle" className="ring-l">years</text>
      </svg>
      <ul>{roles.map(([name, when, , lv]) => <li key={name} className={`lv-${lv}`}><i /><b>{name}</b><span>{when}</span></li>)}</ul>
    </div>
  );
}

/** Process: the four steps as a loop. */
export function LoopSide() {
  return (
    <div className="loop" role="img" aria-label="Audit, plan, execute and improve, repeated in a loop">
      <svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="140" /><circle className="run" cx="200" cy="200" r="140" pathLength="100" /></svg>
      {steps.map(({ icon: Icon, name, tone }) => <div key={name}><span className={`ico ${tone}`}><Icon size={26} /></span><b>{name}</b></div>)}
      <p>Repeats<br />every week</p>
    </div>
  );
}

/** Skills: the rule behind the 33-term search term review. */
export function CodeSide() {
  return (
    <figure className="side code">
      <figcaption>The rule behind a search term review</figcaption>
      <pre><code>
        <span><u>def</u> decide(term, break_even):</span>
        <span>    <u>if</u> term.orders == 0:</span>
        <span>        <u>return</u> <em>&quot;cut&quot;</em></span>
        <span>    <u>if</u> term.acos &gt; break_even:</span>
        <span>        <u>return</u> <em>&quot;watch&quot;</em></span>
        <span>    <u>return</u> <em>&quot;scale&quot;</em></span>
      </code></pre>
      <ul className="num"><li className="lv-advertising"><b>19</b> scale</li><li className="lv-research"><b>1</b> watch</li><li className="lv-operations"><b>13</b> cut</li></ul>
    </figure>
  );
}

const after = [["You send a link", "A product or store, and one line about the problem."], ["I take a look", "Listing, price and the ads a shopper can see."], ["You hear back from me", "What I would fix first, and whether I can help."]];

/** Contact */
export function NextSide() {
  return (
    <div className="side next">
      <h2>What happens next</h2>
      <ol>{after.map(([a, b], i) => <li key={a}><span className="num">{i + 1}</span><b>{a}</b><p>{b}</p></li>)}</ol>
    </div>
  );
}

const facts = [["Now", "Team Lead, Operations and PPC"], ["Degrees", "MS Data Science, BS Mathematics"], ["Certified", "Helium 10"], ["Languages", "English, Urdu"], ["Open to", "Remote worldwide, on-site in Lahore"]];

/** CV */
export function FactSide() {
  return <dl className="side facts-side">{facts.map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>;
}
