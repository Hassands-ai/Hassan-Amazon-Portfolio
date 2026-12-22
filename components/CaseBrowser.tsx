"use client";

import { useState } from "react";
import { cases } from "@/data/cases";
import { CaseCard } from "./ui";

const areas = ["All", "Advertising", "Listings", "Research", "Operations", "Data"];

export default function CaseBrowser() {
  const [area, setArea] = useState("All");
  return (
    <>
      <div className="filters" role="group" aria-label="Filter case studies">
        {areas.map((a) => (
          <button key={a} aria-pressed={a === area} onClick={() => setArea(a)}>{a}</button>
        ))}
      </div>
      <div className="g3" key={area}>
        {cases.filter((c) => area === "All" || c.area === area).map((c, i) => (
          <CaseCard key={c.slug} item={c} i={i} pop />
        ))}
      </div>
    </>
  );
}
