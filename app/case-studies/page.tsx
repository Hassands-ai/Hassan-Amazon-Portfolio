import { AreaSide } from "@/components/Sides";
import type { Metadata } from "next";
import CaseBrowser from "@/components/CaseBrowser";
import { cases } from "@/data/all";
import { Cta, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Case studies", description: "Amazon PPC, listing, product research and FBA case studies with the data and screenshots behind them." };

export default function CaseStudies() {
  return (
    <>
      <PageHero side={<AreaSide />} title={<>Work that can be <span className="grad">inspected.</span></>} text={`${cases.length} studies, each with the screenshot behind it. Real accounts, real numbers, and what I would do next.`} />
      <section className="sec alt"><div className="wrap"><CaseBrowser /></div></section>
      <Cta title="Want your account read like this?" text="Send me a product or store link and I’ll tell you what stands out first." />
    </>
  );
}
