import Link from "next/link";
import { marketplaces } from "@/data/marketplaces";
import Clocks from "@/components/Clocks";
import type { Metadata } from "next";
import MarketplaceGrid from "@/components/MarketplaceGrid";
import { Cta, Head, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Marketplaces", description: "How I work on Amazon, Walmart, eBay, Noon, Shopify, TikTok Shop and Temu, with a 30-day plan for each." };

export default function Marketplaces() {
  return (
    <>
      <PageHero side={<Clocks />} title={<>Seven platforms, <span className="grad">seven plans.</span></>} text="Copying an Amazon listing everywhere rarely works. I have worked hands-on with all seven, across the USA, UK, Europe, UAE and Saudi Arabia. Here is what I change on each one." />
      <section className="sec alt"><div className="wrap"><MarketplaceGrid /></div></section>
      <section className="sec">
        <div className="wrap">
          <Head title="Side by side" text="What I would do in the first week on each platform." />
          <div className="tablewrap" data-r="">
            <table className="compare">
              <thead><tr><th scope="col">Platform</th><th scope="col">Main idea</th><th scope="col">First week</th><th scope="col">Full plan</th></tr></thead>
              <tbody>{marketplaces.map((m) => <tr key={m.slug}><th scope="row">{m.name}</th><td>{m.headline}</td><td>{m.plan[0].what}</td><td><Link href={`/marketplaces/${m.slug}`}>30 days</Link></td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>
      <Cta title="Which platform should be next?" text="Send me your product and current price. I’ll tell you which marketplace I would try first." />
    </>
  );
}
