"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cases } from "@/data/all";
import { photo } from "@/data/photos";
import { CaseCard } from "./ui";

const tests: Record<string, (c: (typeof cases)[number]) => boolean> = {
  All: () => true,
  "Freelance projects": (c) => c.kind === "Freelance project",
  "Growth blueprints": (c) => c.kind !== "Freelance project",
  Advertising: (c) => c.area === "Advertising",
  Listings: (c) => c.area === "Listings",
  Research: (c) => c.area === "Research",
  Operations: (c) => c.area === "Operations",
  Data: (c) => c.area === "Data",
};

export default function CaseBrowser() {
  const [on, setOn] = useState("All");
  const shown = cases.filter(tests[on]);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter case studies">
        {Object.keys(tests).map((t) => (
          <button key={t} aria-pressed={t === on} onClick={() => setOn(t)}>
            {t} <span className="num">{cases.filter(tests[t]).length}</span>
          </button>
        ))}
      </div>
      <div className="g3" key={on}>
        {shown.map((c, i) => <CaseCard key={c.slug} item={c} i={Math.min(i, 8)} pop lead={i === 0 && c.facts.length > 0} />)}
        {on === "All" && (
          <div className="card wide pop" style={{ "--i": 8 } as React.CSSProperties}>
            <Image className="bgp" src={photo("growth")} width={1120} height={840} alt="" sizes="860px" />
            <h3>Is your problem on this list?</h3>
            <p>Send me the product link and tell me which study sounds like you. I’ll tell you what I would check first.</p>
            <Link className="btn btn-white" href="/contact">Tell me about it</Link>
          </div>
        )}
      </div>
    </>
  );
}
