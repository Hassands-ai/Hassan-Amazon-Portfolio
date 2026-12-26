"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const cards = [
  { src: "us-account-2026", w: 1100, h: 630, name: "Seller Central sales" },
  { src: "ads-console-2026", w: 1740, h: 904, name: "Amazon Ads console" },
  { src: "research-titanium", w: 1672, h: 941, name: "Product research" },
  { src: "inventory-plan", w: 1672, h: 941, name: "Inventory plan" },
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
          <Image src={`/work/${c.src}.webp`} width={c.w} height={c.h} alt={`${c.name}, from Hassan’s own work`} sizes="(max-width: 960px) 94vw, 720px" priority={i < 2} />
        </div>
      ))}
    </div>
  );
}
