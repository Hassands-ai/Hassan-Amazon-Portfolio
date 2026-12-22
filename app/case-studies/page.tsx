import type { Metadata } from "next";
import CaseBrowser from "@/components/CaseBrowser";
import Closing from "@/components/Closing";
import MarketplaceList from "@/components/MarketplaceList";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Amazon PPC, listing, product research and FBA case studies with the data and screenshots behind them.",
};

export default function CaseStudies() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Case studies</h1>
          <p className="lead">
            What was wrong, what I decided and what the data showed. Client names and product codes
            are hidden where they need to be.
          </p>
        </div>
      </header>
      <section className="band">
        <div className="wrap">
          <CaseBrowser />
        </div>
      </section>
      <section className="band mist">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Marketplace plans</h2>
              <p className="muted">
                Walmart, eBay, Noon, Shopify and more: what changes on each one and how I would run
                the first month.
              </p>
            </div>
          </div>
          <MarketplaceList />
        </div>
      </section>
      <Closing />
    </>
  );
}
