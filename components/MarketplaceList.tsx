import Link from "next/link";
import { marketplaces } from "@/data/marketplaces";

export default function MarketplaceList() {
  return (
    <ul className="mk-list">
      {marketplaces.map((m) => (
        <li key={m.slug}>
          <Link href={`/marketplaces/${m.slug}`} className="mk-row">
            <strong>{m.name}</strong>
            <span>
              {m.headline}
              <span className="muted">{m.basisNote}</span>
            </span>
            <span className={m.basis === "Hands-on" ? "tag keep" : "tag watch"}>{m.basis}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
