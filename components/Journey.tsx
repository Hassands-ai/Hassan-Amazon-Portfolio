"use client";

import { ArrowRight, Check, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { journey } from "@/data/content";
import { alt, photo } from "@/data/photos";

/** The private label path. The photo stays in view and changes as each stage scrolls past. */
export default function Journey() {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.n))),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    list.current?.querySelectorAll("li[data-n]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="journey">
      <div className="j-view" aria-hidden="true">
        <div className="j-frame">
          {journey.map((s, i) => (
            <Image key={s.step} className={i === on ? "on" : i < on ? "past" : ""} src={photo(s.photo)} width={1120} height={840} alt="" sizes="620px" />
          ))}
          <p className="j-proof" key={on}><TrendingUp size={21} /> {journey[on].proof}</p>
        </div>
        <div className="j-rail">
          {journey.map((s, i) => <span key={s.step} className={i <= on ? "on" : ""}>{s.step}</span>)}
        </div>
      </div>
      <ol ref={list}>
        {journey.map((s, i) => (
          <li key={s.step} data-n={i} className={i === on ? "on" : ""}>
            <Image className="j-small" src={photo(s.photo)} width={1120} height={840} alt={alt(s.photo)} sizes="92vw" />
            <p className="j-step"><b>{i + 1}</b> {s.step}</p>
            <h3>{s.title}</h3>
            <p className="muted">{s.text}</p>
            <ul className="ticks">{s.points.map((p) => <li key={p}><Check size={18} strokeWidth={3} /><span>{p}</span></li>)}</ul>
            <p className="j-proof small"><TrendingUp size={20} /> {s.proof}</p>
            <Link href={s.href} className="more">See the proof <ArrowRight size={18} /></Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
