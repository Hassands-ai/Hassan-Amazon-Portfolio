import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { marketplaces } from "@/data/marketplaces";
import { order } from "./ui";

export default function MarketplaceGrid() {
  return (
    <div className="g3">
      {marketplaces.map((m, i) => (
        <Link key={m.slug} href={`/marketplaces/${m.slug}`} className="card mk" data-r="" style={order(i % 3)}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <p className="big" style={{ fontSize: "1.75rem" }}>{m.name}</p>
            <span className={m.basis === "Hands-on" ? "tag hands" : "tag"} style={{ alignSelf: "center" }}>{m.basis}</span>
          </div>
          <h3>{m.headline}</h3>
          <p>{m.basisNote}</p>
          <span className="more">See the 30-day plan <ArrowRight size={18} /></span>
        </Link>
      ))}
      <div className="card wide" data-r="zoom">
        <h3>Not sure where to sell next?</h3>
        <p>Send me your product and current price. I’ll tell you which platform I would try first, and why.</p>
        <Link className="btn btn-white" href="/contact">Ask me <ArrowRight className="go" size={19} /></Link>
      </div>
    </div>
  );
}
