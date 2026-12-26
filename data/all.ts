import { cases as studies, type CaseStudy } from "./cases";

export type Case = CaseStudy & { kind: "Freelance project" | "Concept"; channel: string };

/** Every study here has a real screenshot behind it. The Data study is a labelled concept. */
export const cases: Case[] = studies.map((c) => ({
  ...c,
  kind: c.area === "Data" ? "Concept" : "Freelance project",
  channel: c.area === "Data" ? "AI and data" : "Amazon",
}));
