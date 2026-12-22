import type { Metadata } from "next";
import Closing from "@/components/Closing";

export const metadata: Metadata = {
  title: "Services",
  description: "PPC management, listing optimization, product launches, inventory planning and reporting for marketplace brands.",
};

const services = [
  {
    name: "PPC management",
    text: "Campaign structure, bids, budgets and negatives across Sponsored Products, Brands and Display.",
    get: ["Search term review and negative list", "Separate research and scaling campaigns", "Break-even ACoS for each product"],
  },
  {
    name: "Listings and catalog",
    text: "Titles, bullets, backend keywords and A+ Content, plus the flat file work that keeps variations together.",
    get: ["Keyword map by shopper intent", "Rewritten copy ready to upload", "Broken variations and suppressed listings fixed"],
  },
  {
    name: "Product research and launch",
    text: "Checking whether a product deserves your money, then planning its first weeks on sale.",
    get: ["Scorecard on demand, price and competition", "Landed cost and margin check", "Launch campaigns matched to stock"],
  },
  {
    name: "Inventory and reporting",
    text: "Restock plans, aged stock reviews and reports that say what to do next.",
    get: ["Restock plan in full cases", "Aged stock list with an action for each SKU", "Report on ACoS, TACoS and margin"],
  },
];

const steps = [
  { when: "Audit", what: "I read your reports, listings and stock levels, and list the problems by what they cost you." },
  { when: "Plan", what: "You get a short written plan: what changes first, what it needs and how we will judge it." },
  { when: "Execute", what: "I make the changes in small batches so we can see what each one did." },
  { when: "Report", what: "You see the numbers, what I learned and the next step, in plain language." },
];

export default function Services() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Services</h1>
          <p className="lead">
            Take one of these, or have me run the account. Remote for clients worldwide, on-site in
            Lahore.
          </p>
        </div>
      </header>
      <section className="band">
        <div className="wrap two" style={{ rowGap: 56 }}>
          {services.map((s) => (
            <div key={s.name}>
              <h2 style={{ fontSize: "1.6rem" }}>{s.name}</h2>
              <p>{s.text}</p>
              <ul className="plain-list">
                {s.get.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="band mist">
        <div className="wrap">
          <h2 style={{ marginBottom: 26 }}>How we would work</h2>
          <ol className="plan">
            {steps.map((s) => (
              <li key={s.when}>
                <strong>{s.when}</strong>
                <span>{s.what}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Closing />
    </>
  );
}
