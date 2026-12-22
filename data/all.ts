import { cases as client, type CaseStudy } from "./cases";
import { samples } from "./samples";

export type Case = Omit<CaseStudy, "facts"> & {
  kind: "Client work" | "Concept" | "Sample project";
  channel: string;
  art: string;
  hue: number;
  facts: { value: string; label: string }[];
  plan?: string[];
  sums?: [string, string][];
};

const look: Record<string, [string, number]> = {
  "amazon-ads-483k": ["chart", 1],
  "search-term-triage": ["fabric", 4],
  "acos-vs-tacos": ["donut", 2],
  "titanium-vs-burger-press": ["board", 5],
  "color-size-variations": ["fabric", 3],
  "keyword-map-puzzle-book": ["book", 6],
  "aged-inventory": ["box", 2],
  "shipment-reconciliation": ["box", 4],
  "forecasting-and-ai-prototypes": ["chart", 6],
};

export const cases: Case[] = [
  ...client.map((c) => ({
    ...c,
    kind: (c.area === "Data" ? "Concept" : "Client work") as Case["kind"],
    channel: c.area === "Data" ? "AI and data" : "Amazon",
    art: look[c.slug][0],
    hue: look[c.slug][1],
  })),
  ...samples.map((s) => ({
    slug: s.slug, title: s.title, summary: s.summary, area: s.area, figure: s.figure, bars: s.bars,
    channel: s.channel, art: s.art, hue: s.hue, plan: s.plan, sums: s.sums,
    kind: "Sample project" as const,
    context: s.channel,
    facts: [],
    images: [],
    sections: [
      { heading: "The brief", body: [s.brief] },
      { heading: "The takeaway", body: [s.takeaway] },
    ],
  })),
];
