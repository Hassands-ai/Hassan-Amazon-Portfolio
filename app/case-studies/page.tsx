import type { Metadata } from "next";
import CaseBrowser from "@/components/CaseBrowser";
import MarketplaceGrid from "@/components/MarketplaceGrid";
import { cases } from "@/data/all";
import { Cta, Head, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Case studies", description: "Amazon PPC, listing, product research and FBA case studies with the data and screenshots behind them." };

export default function CaseStudies() {
  return (
    <>
      <PageHero title={<>Work that can be <span className="grad">inspected.</span></>} text={`${cases.length} studies, each with the screenshot behind it. Real accounts, real numbers, and what I would do next.`} />
      <section className="sec alt"><div className="wrap"><CaseBrowser /></div></section>
      <section className="sec">
        <div className="wrap">
          <Head kick="Walmart, eBay, Noon, Shopify and more" title="Marketplace plans" text="What changes on each platform and how I would run the first month." />
          <MarketplaceGrid />
        </div>
      </section>
      <Cta />
    </>
  );
}
