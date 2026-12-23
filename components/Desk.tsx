"use client";

import { ArrowRight, Boxes, Brain, FileText, Megaphone, Search, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/** Hassan's own working files. `spot` marks the part to zoom into, as percentages of the image. */
const screens = [
  { icon: Search, level: "research", name: "Product hunting and sourcing", file: "Product research", src: "research-titanium", w: 1672, h: 941, spot: [83.5, 25, 15.6, 12.4], text: "I score demand, price and reviews, then check supplier cost and margin before any order.", find: "3 of the top 10 sellers have under 75 reviews, so there is still room to enter.", href: "titanium-vs-burger-press" },
  { icon: FileText, level: "listings", name: "Listings and keywords", file: "Keyword research", src: "keyword-research", w: 1625, h: 968, spot: [2.4, 25.7, 21, 3], text: "I map keywords by what the shopper wants, then place them in the title, bullets and backend.", find: "“Ocean coloring book” has fewer searches than “kids books”, but the right buyer.", href: "keyword-map-puzzle-book" },
  { icon: Megaphone, level: "advertising", name: "Amazon PPC", file: "Search term analysis", src: "search-term-report", w: 1765, h: 891, spot: [2.4, 65.6, 91.4, 28], text: "I color every search term: scale it, watch it or cut it. Then budget follows the green rows.", find: "13 searches took $81.69 and brought no orders.", href: "search-term-triage" },
  { icon: TrendingUp, level: "scale", name: "Scaling", file: "Amazon Ads console", src: "ads-console-2026", w: 1740, h: 904, spot: [5.4, 29, 74, 9.6], text: "I raise spend only where the numbers hold, and watch ACoS month by month.", find: "$483,075 in ad sales at 16.92% ACoS.", href: "amazon-ads-483k" },
  { icon: Boxes, level: "operations", name: "Stock and FBA", file: "Inventory plan", src: "inventory-plan", w: 1672, h: 941, spot: [53, 19.2, 31, 25], text: "I plan restocks by the case and catch old stock before the fees do.", find: "759 units were older than 180 days across 12 SKUs.", href: "aged-inventory" },
  { icon: Brain, level: "data", name: "Data science", file: "Forecasting prototype", src: "demand-forecast", w: 1672, h: 941, spot: [17, 33, 45, 30], text: "I build tools that forecast demand, so reorders are based on what is coming.", find: "A prototype I designed. The figures shown are demo data.", href: "forecasting-and-ai-prototypes" },
];

export default function Desk() {
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const s = screens[on];

  // Moves on by itself only while in view and until someone picks a screen.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !box.current) return;
    const io = new IntersectionObserver(([e]) => setAuto(e.isIntersecting && !box.current?.dataset.held), { threshold: 0.35 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setOn((on + 1) % screens.length), 6500);
    return () => clearTimeout(id);
  }, [auto, on]);

  // Tell the page light that the color changed.
  useEffect(() => {
    dispatchEvent(new Event("scroll"));
  }, [on]);

  function choose(i: number) {
    if (box.current) box.current.dataset.held = "1";
    setAuto(false);
    setOn(i);
  }

  return (
    <div className={`desk lv-${s.level}`} data-level={s.level} ref={box}>
      <div className="desk-list" role="tablist" aria-label="My working files" aria-orientation="vertical"
        onKeyDown={(e) => {
          const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          const n = (on + d + screens.length) % screens.length;
          choose(n);
          document.getElementById(`desk-${n}`)?.focus();
        }}
      >
        {screens.map(({ icon: Icon, ...x }, i) => (
          <button key={x.name} id={`desk-${i}`} role="tab" aria-selected={i === on} aria-controls="desk-view" tabIndex={i === on ? 0 : -1} onClick={() => choose(i)} className={`lv-${x.level}${auto && i === on ? " auto" : ""}`}>
            <Icon size={22} /> <span>{x.name}</span>
          </button>
        ))}
      </div>
      <div className="desk-main" id="desk-view" role="tabpanel" aria-labelledby={`desk-${on}`}>
        <div className="win big-win">
          <div className="win-bar"><i /><i /><i /><span>{s.file}</span></div>
          <div className="win-view">
            {screens.map((x, i) => {
              const [l, t, w, h] = x.spot;
              return (
                <div key={x.src} className={i === on ? "layer on" : "layer"} style={{ transformOrigin: `${l < 12 ? 0 : l + w > 88 ? 100 : l + w / 2}% ${t + h / 2}%`, "--z": Math.min(1.7, 88 / w) } as React.CSSProperties} aria-hidden={i !== on}>
                  <Image src={`/work/${x.src}.webp`} width={x.w} height={x.h} alt={`${x.file} by Hassan Iqbal`} sizes="(max-width: 960px) 160vw, 1400px" />
                  <span className="spot" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }} />
                </div>
              );
            })}
          </div>
        </div>
        <div className="desk-note" key={on}>
          <div>
            <p className="find">{s.find}</p>
            <p className="muted">{s.text}</p>
          </div>
          <Link href={`/case-studies/${s.href}`} className="btn btn-main sm">Read the story <ArrowRight className="go" size={18} /></Link>
        </div>
      </div>
    </div>
  );
}
