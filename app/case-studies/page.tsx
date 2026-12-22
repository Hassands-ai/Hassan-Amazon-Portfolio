import type { Metadata } from "next";
import CaseBrowser from "@/components/CaseBrowser";
import MarketplaceGrid from "@/components/MarketplaceGrid";
import { Cta, Head, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Case studies", description: "Amazon PPC, listing, product research and FBA case studies with the data and screenshots behind them." };

export default function CaseStudies() {
  return (
    <>
      <PageHero ads={5} title={<>Work that can be <span className="grad">inspected.</span></>} text="20 studies across seven platforms. “Client work” uses real account data. “Sample project” is a modelled example that shows how I would solve a common problem." />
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
