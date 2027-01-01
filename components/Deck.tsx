"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const cards = [
  { src: "titanium-ppc-december", w: 1605, h: 590, name: "Titanium board, 6.45 ROAS" },
  { src: "research-titanium", w: 1672, h: 941, name: "Product research" },
  { src: "uk-ppc-portfolios", w: 1595, h: 601, name: "UK ads, 4.23 ROAS" },
  { src: "keyword-research", w: 1625, h: 968, name: "Keyword research" },
];

/** A stack of Hassan's real screens that deals the next one to the front. */
export default function Deck() {
  const [top, setTop] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTop((n) => (n + 1) % cards.length), 3600);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="deck">
      {cards.map((c, i) => (
        <div key={c.src} className={`win pos-${(i - top + cards.length) % cards.length}`}>
          <div className="win-bar"><i /><i /><i /><span>{c.name}</span></div>
          <Image src={`/work/${c.src}.webp`} width={c.w} height={c.h} alt={`${c.name}, a screen from Hassan’s own work`} sizes="(max-width: 960px) 94vw, 720px" priority={i < 2} />
        </div>
      ))}
    </div>
  );
}
