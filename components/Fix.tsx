"use client";

import { ArrowRight, Check, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { wa } from "@/data/site";

const problems = [
  { level: "advertising", name: "My ads cost too much", title: "Find the clicks that never buy", checks: ["Search terms with spend and no orders", "Break-even ACoS for each product", "Budget caught in broad and auto campaigns"], proof: "In one review, 13 search terms had used 70% of the spend and sold nothing.", href: "search-term-triage" },
  { level: "scale", name: "My sales have stopped growing", title: "Work out what growth is waiting for", checks: ["Sales per unit, not only units", "Winning terms that are short of budget", "Offer, images and price beside your rivals"], proof: "One USA account grew 85% to $1.47M, with only 27% more units.", href: "usa-account-1-47m" },
  { level: "listings", name: "I get visits but few orders", title: "Fix the page before buying more traffic", checks: ["Main image and title on a phone", "Questions the bullets leave open", "Reviews, price and delivery promise"], proof: "A new UK account reached a 13.3% conversion rate in its first six months on record.", href: "uk-launch-six-months" },
  { level: "research", name: "I need a product to launch", title: "Choose with numbers, then order small", checks: ["Demand, price and review gap", "Supplier quotes on Alibaba and 1688", "Landed cost and room for launch ads"], proof: "One scorecard compared two product ideas and showed a 2.5x gap in average price.", href: "titanium-vs-burger-press" },
  { level: "operations", name: "My stock or account is a mess", title: "Stop the losses first", checks: ["Aged stock and storage fees", "Shipments that arrived short", "Defect rate, tracking and policy issues"], proof: "3,822 orders at a 0.26% defect rate, against Amazon’s 1% limit.", href: "account-health" },
];

/** Visitors pick their problem and get the first checks, one real result and a ready message. */
export default function Fix() {
  const [on, setOn] = useState(0);
  const p = problems[on];
  return (
    <div className="fix">
      <div className="fix-list" role="group" aria-label="Choose your problem">
        {problems.map((x, i) => (
          <button key={x.name} className={`lv-${x.level}`} aria-pressed={i === on} onClick={() => setOn(i)}>{x.name} <ArrowRight size={20} /></button>
        ))}
      </div>
      <div className={`fix-card lv-${p.level}`} key={on} aria-live="polite">
        <h3>{p.title}</h3>
        <p className="fix-sub">What I would check first</p>
        <ul>{p.checks.map((c) => <li key={c}><Check size={20} strokeWidth={3} /> {c}</li>)}</ul>
        <p className="fix-proof">{p.proof} <Link href={`/case-studies/${p.href}`}>See the case study</Link></p>
        <a className="btn btn-white" href={wa(`Hi Hassan, my problem is: "${p.name}". Here is my product or store link: `)}><MessageCircle size={19} /> Ask me about this</a>
      </div>
    </div>
  );
}
