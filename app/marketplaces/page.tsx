import type { Metadata } from "next";
import MarketplaceGrid from "@/components/MarketplaceGrid";
import { Cta, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Marketplaces", description: "How I work on Amazon, Walmart, eBay, Noon, Shopify, TikTok Shop and Temu, with a 30-day plan for each." };

export default function Marketplaces() {
  return (
    <>
      <PageHero ads={7} title={<>Seven platforms, <span className="grad">seven plans.</span></>} text="Copying an Amazon listing everywhere rarely works. “Hands-on” means I have worked on the platform. “Playbook” means it is my plan for a launch there, not a past client result." />
      <section className="sec alt"><div className="wrap"><MarketplaceGrid /></div></section>
      <Cta />
    </>
  );
}
