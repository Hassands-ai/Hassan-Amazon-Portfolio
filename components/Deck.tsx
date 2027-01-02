"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const cards = [
  { src: "hero-ads", w: 1612, h: 432, slug: "amazon-ads-483k", value: "$483,075", label: "in Amazon ad sales", tab: "$483K ad sales", facts: [["16.92%", "ACoS"], ["5.91", "ROAS"], ["6,965", "Purchases"]] },
  { src: "hero-titanium", w: 1576, h: 338, slug: "titanium-cutting-board-ppc", value: "6.45 ROAS", label: "on a private label product", tab: "6.45 ROAS", facts: [["15.51%", "ACoS"], ["$4,909", "Ad sales"], ["23", "Days"]] },
  { src: "hero-uk-launch", w: 874, h: 310, slug: "uk-launch-six-months", value: "£22,836", label: "from a new UK account", tab: "£22.8K launch", facts: [["13.3%", "Conversion"], ["98.9%", "Featured offer"], ["794", "Units"]] },
  { src: "hero-uk-ads", w: 1570, h: 340, slug: "uk-ppc-two-products", value: "4.23 ROAS", label: "across two UK products", tab: "4.23 ROAS UK", facts: [["£10,040", "Ad sales"], ["23.65%", "ACoS"], ["337", "Purchases"]] },
];

/** The strongest results, one at a time: the number first, then the Amazon screen it comes from. */
export default function Deck() {
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setOn((on + 1) % cards.length), 5200);
    return () => clearTimeout(id);
  }, [on, auto]);
  return (
    <div className="win-show" onPointerEnter={() => setAuto(false)} onPointerLeave={() => setAuto(true)}>
      <div className="ws-cards">
        {cards.map((c, i) => (
          <Link key={c.src} href={`/case-studies/${c.slug}`} className="ws-card" data-pos={(i - on + cards.length) % cards.length} tabIndex={i === on ? 0 : -1} aria-hidden={i !== on}>
            <div className="ws-top">
              <p><b className="num">{c.value}</b><span>{c.label}</span></p>
              <ul className="num">{c.facts.map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}</ul>
            </div>
            <div className="ws-shot"><Image src={`/work/${c.src}.webp`} width={c.w} height={c.h} alt={`Amazon screen showing ${c.value} ${c.label}`} sizes="(max-width: 960px) 94vw, 760px" priority={i === 0} /></div>
          </Link>
        ))}
      </div>
      <div className="ws-tabs" role="group" aria-label="Choose a result">
        {cards.map((c, i) => <button key={c.src} aria-pressed={i === on} onClick={() => { setOn(i); setAuto(false); }}>{c.tab}</button>)}
      </div>
    </div>
  );
}
