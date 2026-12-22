import type { MetadataRoute } from "next";
import { cases } from "@/data/cases";
import { marketplaces } from "@/data/marketplaces";
import { nav, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/process",
    "/skills",
    "/cv",
    ...nav.map((n) => n.href),
    ...cases.map((c) => `/case-studies/${c.slug}`),
    ...marketplaces.map((m) => `/marketplaces/${m.slug}`),
  ].map((p) => ({ url: site.url + p }));
}
