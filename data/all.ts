import { cases as client, type CaseStudy } from "./cases";
import { samples } from "./samples";

export type Case = Omit<CaseStudy, "facts"> & {
  kind: "Freelance project" | "Concept" | "Growth blueprint";
  channel: string;
  facts: { value: string; label: string }[];
  plan?: string[];
  sums?: [string, string][];
};

export const cases: Case[] = [
  ...client.map((c) => ({
    ...c,
    kind: (c.area === "Data" ? "Concept" : "Freelance project") as Case["kind"],
    channel: c.area === "Data" ? "AI and data" : "Amazon",
  })),
  ...samples.map((s) => ({
    slug: s.slug, title: s.title, summary: s.summary, area: s.area, figure: s.figure, bars: s.bars,
    channel: s.channel, plan: s.plan, sums: s.sums,
    kind: "Growth blueprint" as const,
    context: s.channel,
    facts: [],
    images: [],
    sections: [
      { heading: "The brief", body: [s.brief] },
      { heading: "The takeaway", body: [s.takeaway] },
    ],
  })),
];
