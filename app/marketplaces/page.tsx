import Clocks from "@/components/Clocks";
import type { Metadata } from "next";
import MarketplaceGrid from "@/components/MarketplaceGrid";
import { Cta, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Marketplaces", description: "How I work on Amazon, Walmart, eBay, Noon, Shopify, TikTok Shop and Temu, with a 30-day plan for each." };

export default function Marketplaces() {
  return (
    <>
      <PageHero side={<Clocks />} title={<>Seven platforms, <span className="grad">seven plans.</span></>} text="Copying an Amazon listing everywhere rarely works. I have worked hands-on with all seven, across the USA, UK, Europe, UAE and Saudi Arabia. Here is what I change on each one." />
      <section className="sec alt"><div className="wrap"><MarketplaceGrid /></div></section>
      <Cta title="Which platform should be next?" text="Send me your product and current price. I’ll tell you which marketplace I would try first." />
    </>
  );
}
