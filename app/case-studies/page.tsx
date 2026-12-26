import type { Metadata } from "next";
import CaseBrowser from "@/components/CaseBrowser";
import MarketplaceGrid from "@/components/MarketplaceGrid";
import { cases } from "@/data/all";
import { Cta, Head, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Case studies", description: "Amazon PPC, listing, product research and FBA case studies with the data and screenshots behind them." };

export default function CaseStudies() {
  return (
    <>
      <PageHero title={<>Work that can be <span className="grad">inspected.</span></>} text={`${cases.length} studies across seven platforms. Freelance projects use real account data. Growth blueprints are modelled plans for problems sellers ask about most.`} />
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
