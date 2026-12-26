"use client";

import { ArrowRight, Boxes, Brain, FileText, Megaphone, Search, TrendingUp } from "lucide-react";
import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

const v = (o: Record<string, string | number>) => o as CSSProperties;

/** Two values side by side as growing bars. */
function Versus({ rows, a, b }: { a: string; b: string; rows: [string, number, string, number, string][] }) {
  return (
    <div className="vs">
      <p className="vs-key"><span><i className="hi" />{a}</span><span><i />{b}</span></p>
      {rows.map(([label, x, xt, y, yt], r) => {
        const max = Math.max(x, y);
        return (
          <div className="vs-row" key={label}>
            <p>{label}</p>
            {[[x, xt, "hi"], [y, yt, ""]].map(([n, t, c], k) => (
              <div className="vs-bar" key={k}><i className={String(c)} style={v({ width: `${(Number(n) / max) * 74}%`, "--d": r * 0.22 + k * 0.1 })} /><b className="num" style={v({ "--d": r * 0.22 + 0.55 })}>{t}</b></div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

/** One dot for each of the 33 reviewed search terms, sorted into three groups. */
function Sorted() {
  const groups = [
    { name: "Scale", n: 19, spend: "$13.87 spent", sold: "$1,224 in sales", c: "keep" },
    { name: "Watch", n: 1, spend: "$21.10 spent", sold: "57% ACoS", c: "watch" },
    { name: "Cut", n: 13, spend: "$81.69 spent", sold: "No orders", c: "cut" },
  ];
  return (
    <div className="sorted">
      {groups.map((g, k) => (
        <div key={g.name} className={g.c}>
          <p className="sorted-n"><b className="num">{g.n}</b> {g.name}</p>
          <div className="pile">{Array.from({ length: g.n }, (_, i) => <i key={i} style={v({ "--dx": `${((i * 73 + k * 131) % 460) - 230 + (1 - k) * 210}px`, "--dy": `${((i * 47 + k * 61) % 210) - 90}px`, "--d": (i % 9) * 0.06 + k * 0.15 })} />)}</div>
          <p className="sorted-t">{g.spend}<br />{g.sold}</p>
        </div>
      ))}
    </div>
  );
}

function Placed() {
  const slots: [string, [string, string][], boolean][] = [
    ["Title", [["ocean coloring book", "1,777"], ["word search", "11,515"]], true],
    ["Bullets", [["books for 6 year old girls", ""]], true],
    ["Left out", [["kids books", "39,832"]], false],
  ];
  let n = 0;
  return (
    <div className="placed">
      {slots.map(([name, words, used]) => (
        <div key={name} className={used ? "" : "out"}><b>{name}</b><p>{words.map(([w, s]) => <span key={w} style={v({ "--d": 0.3 + n++ * 0.35 })}>{w}{s && <small className="num">{s} searches</small>}</span>)}</p></div>
      ))}
    </div>
  );
}

function Ages() {
  const bands: [string, number, boolean][] = [["0 to 90", 80, false], ["91 to 180", 40, false], ["181 to 270", 615, true], ["271 to 365", 29, true], ["Over 365", 115, true]];
  return (
    <div className="ages">
      {bands.map(([l, n, old], i) => <div key={l}><b className="num" style={v({ "--d": i * 0.14 + 0.5 })}>{n}</b><i className={old ? "old" : ""} style={v({ height: `${Math.max(3, (n / 615) * 100)}%`, "--d": i * 0.14 })} /><span>{l}<br />days</span></div>)}
    </div>
  );
}

const tabs: { icon: typeof Search; level: string; name: string; ask: string; answer: string; act: string; href: string; scene: ReactNode }[] = [
  { icon: Search, level: "research", name: "Product hunting", ask: "Titanium cutting board or burger press?", answer: "The titanium board won on price, revenue and demand.", act: "A $40 price leaves room for fees and launch ads. A $16 price does not.", href: "titanium-vs-burger-press",
    scene: <Versus a="Titanium cutting board" b="Burger press" rows={[["Average price", 40, "$40", 16, "$16"], ["Average revenue", 81423, "$81,423", 48823, "$48,823"], ["Monthly searches", 69824, "69,824", 37579, "37,579"]]} /> },
  { icon: FileText, level: "listings", name: "Listings and keywords", ask: "Which searches belong in this listing?", answer: "The biggest keyword was the wrong one.", act: "“Kids books” could mean anything. Specific searches bring the parent who wants this book.", href: "keyword-map-puzzle-book", scene: <Placed /> },
  { icon: Megaphone, level: "advertising", name: "Amazon PPC", ask: "Where is the ad money going?", answer: "13 of 33 search terms took 70% of the spend and sold nothing.", act: "Those 13 go to negatives. The 19 that sold get targets of their own.", href: "search-term-triage", scene: <Sorted /> },
  { icon: TrendingUp, level: "scale", name: "Scaling", ask: "Is the account growing, or just busier?", answer: "Growing. Sales per day beat 2025 in every period.", act: "Units rose 27% and sales rose 85%, so most of the growth came from the value of each unit.", href: "usa-account-1-47m",
    scene: <Versus a="2026, sales per day" b="2025" rows={[["January to August", 3190, "$3,190", 1806, "$1,806"], ["September", 5158, "$5,158", 1338, "$1,338"], ["October to 16 December", 7043, "$7,043", 4107, "$4,107"]]} /> },
  { icon: Boxes, level: "operations", name: "Stock and FBA", ask: "Which stock is quietly costing money?", answer: "759 of 879 units were over 180 days old.", act: "Most sat in one age band, early enough to clear with a price cut before it aged further.", href: "aged-inventory", scene: <Ages /> },
  { icon: Brain, level: "data", name: "Data science", ask: "Are cheaper clicks better clicks?", answer: "No. The $0.70 clicks cost twice as much per sale.", act: "Splitting one campaign by date showed it. December clicks cost more and led to a purchase far more often.", href: "titanium-cutting-board-ppc",
    scene: <Versus a="1 to 23 December" b="Other days" rows={[["Cost per click", 1.49, "$1.49", 0.7, "$0.70"], ["Clicks that became purchases", 18.4, "18.4%", 4.2, "4.2%"], ["Ad cost per purchase", 8.1, "$8.10", 16.46, "$16.46"]]} /> },
];

/** Six real decisions, each drawn from the numbers in its case study. */
export default function Decisions() {
  const [on, setOn] = useState(2);
  const [seen, setSeen] = useState(false);
  const [auto, setAuto] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const t = tabs[on];

  // Moves on by itself only while in view and until someone picks a skill.
  useEffect(() => {
    if (!box.current) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setSeen(true);
      setAuto(!still && e.isIntersecting && !box.current?.dataset.held);
    }, { threshold: 0.3 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    dispatchEvent(new Event("scroll"));
    if (!auto) return;
    const id = setTimeout(() => setOn((on + 1) % tabs.length), 7500);
    return () => clearTimeout(id);
  }, [auto, on]);

  function choose(i: number) {
    if (box.current) box.current.dataset.held = "1";
    setAuto(false);
    setOn(i);
  }

  return (
    <div className={`dec lv-${t.level}${seen ? " go" : ""}`} data-level={t.level} ref={box}>
      <div className="dec-tabs" role="group" aria-label="Choose a skill">
        {tabs.map(({ icon: Icon, ...x }, i) => (
          <button key={x.name} aria-pressed={i === on} onClick={() => choose(i)} className={`lv-${x.level}${auto && i === on ? " auto" : ""}`}><Icon size={20} /> {x.name}</button>
        ))}
      </div>
      <div className="dec-stage" key={on}>
        <div className="dec-copy">
          <p className="dec-ask">{t.ask}</p>
          <h3>{t.answer}</h3>
          <p className="dec-act">{t.act}</p>
          <Link href={`/case-studies/${t.href}`} className="btn btn-white">Read the case study <ArrowRight className="go" size={18} /></Link>
        </div>
        <div className="dec-scene">{t.scene}</div>
      </div>
    </div>
  );
}
