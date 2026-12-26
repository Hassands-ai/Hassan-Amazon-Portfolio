import SalesChart from "./SalesChart";
import { Figure } from "./ui";

const kpis = [["$1.47M", "Sales, 1 Jan to 16 Dec 2026"], ["+85%", "Against the same dates in 2025"], ["69,009", "Units ordered"], ["$21.33", "Sales per unit, up from $14.65"]];

export default function Growth() {
  return (
    <div className="res">
      <div className="glass" data-r="left">
        <h3 style={{ marginBottom: 14 }}>Average sales per day</h3>
        <SalesChart />
        <p className="key"><span><i /> 2026</span><span><i /> Same dates, 2025</span></p>
        <p className="muted" style={{ marginTop: 8, fontSize: "0.95rem" }}>Worked out from the account’s own Seller Central snapshots. January to August includes one unusually large day in July.</p>
      </div>
      <div className="kpis" data-r="right">
        {kpis.map(([v, l]) => <div className="glass" key={l}><Figure value={v} label={l} /></div>)}
      </div>
    </div>
  );
}
