"use client";

import { useState } from "react";
import { cases } from "@/data/cases";
import CaseRow from "./CaseRow";

const areas = ["All", "Advertising", "Listings", "Research", "Operations", "Data"];

export default function CaseBrowser() {
  const [area, setArea] = useState("All");
  const shown = cases.filter((c) => area === "All" || c.area === area);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter case studies">
        {areas.map((a) => (
          <button key={a} aria-pressed={a === area} onClick={() => setArea(a)}>
            {a}
          </button>
        ))}
      </div>
      <ul className="case-list">
        {shown.map((c) => (
          <CaseRow key={c.slug} item={c} />
        ))}
      </ul>
    </>
  );
}
