import { Head, order, Ticks } from "./ui";

const craft = [
  { name: "Product hunting", level: "research", text: "Every idea goes through the same scorecard, so a product is chosen on numbers and not on a feeling. Weak ideas stop here, before they cost you stock.", checks: ["Monthly search demand and trend", "Selling price and room for ads", "Revenue spread across the top ten"], get: "A clear yes or no on each idea, with the reasons." },
  { name: "Finding the gap", level: "data", text: "Demand alone is not enough. I look for what current sellers have missed: a size, a feature, a price point or a buyer nobody is speaking to.", checks: ["New sellers winning with few reviews", "Repeated complaints in reviews", "Weak images, titles and keywords"], get: "One specific reason a shopper would pick your product." },
  { name: "Product development", level: "listings", text: "The gap becomes a better product. I turn buyer complaints into a written brief the factory can follow, then test the sample against it.", checks: ["Material, size and finish", "Packaging and what is in the box", "Compliance for the country of sale"], get: "A specification sheet and an approved sample." },
  { name: "Sourcing on Alibaba and 1688", level: "operations", text: "1688 shows prices inside China, and Alibaba suppliers are set up for export. I use both, then compare factories on the full cost of reaching the warehouse.", checks: ["Supplier history and certificates", "Minimum order and lead time", "Landed cost with freight and duty"], get: "A supplier shortlist and a landed cost sheet." },
];

const models = [
  { name: "Private label", level: "research", fit: "You want a brand that is hard to copy", text: "Your own product, improved from the reviews of its rivals, made to your specification." },
  { name: "White label", level: "listings", fit: "You want to be live quickly", text: "A product the factory already makes, sold under your brand with your packaging and listing." },
  { name: "Micro private label", level: "advertising", fit: "You want to test before you commit", text: "A small first order with light branding. Real sales decide whether it earns a bigger one." },
];

/** From product idea to supplier, step by step, and the three label models. */
export default function Build() {
  return (
    <section className="sec alt lv-research" data-level="research">
      <div className="wrap">
        <Head title="Everything a private label needs, from one person" text="I find the product, find the gap, improve it and source it. Then I sell it." />
        <ol className="craft">
          {craft.map((c, i) => (
            <li key={c.name} className={`lv-${c.level}`} data-r="">
              <span className="craft-n num" aria-hidden="true">{i + 1}</span>
              <div><h3>{c.name}</h3><p className="muted">{c.text}</p></div>
              <div><h4>What I check</h4><Ticks items={c.checks} /></div>
              <div className="craft-get"><h4>What you get</h4><p>{c.get}</p></div>
            </li>
          ))}
        </ol>
        <div className="models">
          {models.map((m, i) => (
            <div key={m.name} className={`lv-${m.level}`} data-r="" style={order(i)}><h3>{m.name}</h3><p className="fit">{m.fit}</p><p className="muted">{m.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
