"use client";

import { ArrowUp, Search } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { photo } from "@/data/photos";

const scenes = [
  { q: "titanium cutting board", art: "board", name: "Your cutting board" },
  { q: "electric incense burner", art: "oud", name: "Your incense burner" },
  { q: "stretch velvet fabric", art: "rolls", name: "Your velvet fabric" },
];

/** Illustration of a product climbing search results. Runs only while motion is allowed. */
export default function RankStage() {
  const [scene, setScene] = useState(0);
  const [typed, setTyped] = useState(scenes[0].q.length);
  const [place, setPlace] = useState(0);
  const s = scenes[scene];

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await wait(1800);
      for (let n = 1; !stop; n = (n + 1) % scenes.length) {
        setScene(n);
        setPlace(3);
        for (let i = 0; i <= scenes[n].q.length && !stop; i++) {
          setTyped(i);
          await wait(48);
        }
        for (const p of [2, 1, 0]) {
          if (stop) return;
          await wait(620);
          setPlace(p);
        }
        await wait(2600);
      }
    })();
    return () => { stop = true; };
  }, []);

  const others = [0, 1, 2, 3].filter((n) => n !== place);
  return (
    <div className="rank" aria-hidden="true">
      <div className="rank-bar">
        <Search size={20} />
        <span>{s.q.slice(0, typed)}<i className="caret" /></span>
      </div>
      <div className="rank-list">
        {others.map((slot, i) => (
          <div className="rank-row ghost" key={i} style={{ transform: `translateY(${slot * 100}%)` }}>
            <div><b>{slot + 1}</b><span className="ph" /><span className="lines"><i /><i /></span></div>
          </div>
        ))}
        <div className="rank-row mine" style={{ transform: `translateY(${place * 100}%)` }}>
          <div>
            <b>{place + 1}</b>
            <span className="ph"><Image src={photo(s.art)} width={120} height={90} alt="" /></span>
            <span className="lines"><strong>{s.name}</strong><em>{place === 0 ? "Top of search" : "Climbing"}</em></span>
            <span className={place === 0 ? "up top" : "up"}><ArrowUp size={18} strokeWidth={3} /></span>
          </div>
        </div>
      </div>
    </div>
  );
}
