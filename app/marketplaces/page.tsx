import type { Metadata } from "next";
import Closing from "@/components/Closing";
import MarketplaceList from "@/components/MarketplaceList";

export const metadata: Metadata = {
  title: "Marketplaces",
  description:
    "How I work on Amazon, Walmart, eBay, Noon, Shopify, TikTok Shop and Temu, with a 30-day plan for each.",
};

export default function Marketplaces() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Marketplaces</h1>
          <p className="lead">
            Copying an Amazon listing everywhere rarely works. Each page covers what is different,
            what I do in the first month and one example with the sums shown.
          </p>
        </div>
      </header>
      <section className="band">
        <div className="wrap">
          <MarketplaceList />
          <p className="muted" style={{ marginTop: 24, maxWidth: "68ch" }}>
            “Hands-on” means I have worked on the platform. “Playbook” means it is my plan for a
            launch there, not a past client result.
          </p>
        </div>
      </section>
      <Closing />
    </>
  );
}
