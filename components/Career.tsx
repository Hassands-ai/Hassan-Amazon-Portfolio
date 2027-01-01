"use client";

import { Check } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { industries, jobs, markets } from "@/data/site";

/** Start month and length, counted from January 2022. The chart covers 60 months. */
const spans = [
  { from: 51, len: 9, short: "Leadership", level: "data", gain: "I run a team and its results, not only my own campaigns.", skills: ["Team leadership", "PPC strategy", "KPI reporting", "Account health"] },
  { from: 32, len: 19.5, short: "PPC and brand growth", level: "advertising", gain: "I can take a brand from launch to several marketplaces.", skills: ["Amazon PPC", "Product launches", "A+ Content", "FBA", "eBay, Walmart and Temu"] },
  { from: 16, len: 16, short: "Listings and catalog", level: "listings", gain: "I know why a listing ranks, and what breaks it.", skills: ["Listing SEO", "Keyword research", "Flat files", "Variations"] },
  { from: 0, len: 14, short: "Wholesale and arbitrage", level: "research", gain: "I check the margin before I admire the sales.", skills: ["Sourcing", "Buy Box", "Keepa", "Supplier negotiation"] },
];
const roles = jobs.map((j, i) => ({ ...j, ...spans[i] })).reverse();

/** Five years on one time line. Pick a role to see what it covered. */
export default function Career({ short }: { short?: boolean }) {
  const [on, setOn] = useState(roles.length - 1);
  const r = roles[on];
  return (
    <div className="career">
      <div className="track" data-r="">
        <div className="track-years num" aria-hidden="true">{[2022, 2023, 2024, 2025, 2026].map((y) => <span key={y}>{y}</span>)}</div>
        <div className="track-rows" role="group" aria-label="Choose a role">
          {roles.map((x, i) => (
            <button key={x.company} className={`lv-${x.level}`} aria-pressed={i === on} onClick={() => setOn(i)}
              style={{ "--from": `${(x.from / 60) * 100}%`, "--len": `${(x.len / 60) * 100}%`, "--i": i } as CSSProperties}>
              <span className="track-bar" /><span className="track-name"><b>{x.short}</b> {x.company}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={`role lv-${r.level}`} key={on} aria-live="polite">
        <div>
          <p className="role-when num">{r.dates}</p>
          <h3>{r.title}</h3>
          <p className="role-co">{r.company}{r.place && `, ${r.place}`}</p>
          <p className="role-gain">{r.gain}</p>
        </div>
        <div>
          <ul className="role-did">{r.points.map((p) => <li key={p}><Check size={19} strokeWidth={3} /> {p}</li>)}</ul>
          <ul className="role-skills">{r.skills.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </div>
      <div className={short ? "reach one" : "reach"}>
        <div data-r=""><h3>Product categories</h3><ul>{industries.map((x) => <li key={x}>{x}</li>)}</ul></div>
        {!short && <>
        <div data-r=""><h3>Marketplaces</h3><ul>{["Amazon", "Walmart", "eBay", "Noon", "Shopify", "TikTok Shop", "Temu"].map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div data-r=""><h3>Countries and regions</h3><ul>{markets.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </>}
      </div>
    </div>
  );
}
