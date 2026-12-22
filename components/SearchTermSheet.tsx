"use client";

import { useState } from "react";

// Eight rows taken from the report in the "search-term-triage" case study.
const rows = [
  { term: "glitter fabric", clicks: 76, spend: 27.12, sales: 0, cut: true },
  { term: "fabric", clicks: 64, spend: 21.1, sales: 36.99, cut: false },
  { term: "sequin fabric by the yard", clicks: 24, spend: 7.58, sales: 0, cut: true },
  { term: "metallic fabric", clicks: 17, spend: 6.02, sales: 0, cut: true },
  { term: "sparkly fabric", clicks: 17, spend: 5.64, sales: 0, cut: true },
  { term: "metallic fabric by the yard", clicks: 9, spend: 3.16, sales: 62.34, cut: false },
  { term: "silver glitter fabric", clicks: 7, spend: 2.43, sales: 23.79, cut: false },
  { term: "black iridescent fabric", clicks: 3, spend: 1.29, sales: 120.71, cut: false },
];
const none = rows.map(() => false);
const mine = rows.map((r) => r.cut);
const usd = (n: number) => `$${n.toFixed(2)}`;

export default function SearchTermSheet() {
  const [cut, setCut] = useState<boolean[]>(none);
  const kept = rows.filter((_, i) => !cut[i]);
  const spend = kept.reduce((s, r) => s + r.spend, 0);
  const sales = kept.reduce((s, r) => s + r.sales, 0);
  const isMine = cut.every((c, i) => c === mine[i]);

  return (
    <div className="sheet">
      <div className="sheet-top">
        <h2 style={{ fontSize: "1.3rem" }}>Which searches would you stop paying for?</h2>
        <p>Eight rows from a real search term report. Cut a few and watch the ACoS.</p>
      </div>
      <table className="num">
        <thead>
          <tr>
            <th scope="col">Shopper searched</th>
            <th scope="col" className="opt">Clicks</th>
            <th scope="col">Spend</th>
            <th scope="col">Sales</th>
            <th scope="col" aria-label="Decision" />
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.term} className={cut[i] ? "is-cut" : undefined}>
              <td>{r.term}</td>
              <td className="opt">{r.clicks}</td>
              <td>{usd(r.spend)}</td>
              <td>{usd(r.sales)}</td>
              <td>
                <button
                  className="cut-btn"
                  aria-pressed={cut[i]}
                  aria-label={`Cut ${r.term}`}
                  onClick={() => setCut(cut.map((c, j) => (j === i ? !c : c)))}
                >
                  {cut[i] ? "Undo" : "Cut"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="totals num" aria-live="polite">
        <div>
          <dt>Spend</dt>
          <dd>{usd(spend)}</dd>
        </div>
        <div>
          <dt>Sales</dt>
          <dd>{usd(sales)}</dd>
        </div>
        <div>
          <dt>ACoS</dt>
          <dd className={sales > 0 && spend / sales < 0.2 ? "good" : undefined}>
            {sales > 0 ? `${((spend / sales) * 100).toFixed(1)}%` : "No sales"}
          </dd>
        </div>
      </dl>
      <div className="sheet-foot">
        <p>
          {isMine
            ? "Same sales, 62% less spend. “Fabric” stays on watch with a lower bid because it does sell."
            : "ACoS is ad spend divided by ad sales. Lower is better."}
        </p>
        <button onClick={() => setCut(isMine ? none : mine)}>
          {isMine ? "Start again" : "Show my cuts"}
        </button>
      </div>
    </div>
  );
}
