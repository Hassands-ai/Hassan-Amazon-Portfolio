// Average sales per day, worked out from three Seller Central snapshots of the same account:
// 1 Jan to 31 Aug, September, and 1 Oct to 16 Dec, each against the same dates in 2025.
const labels = ["Jan to Aug", "September", "Oct to 16 Dec"];
const now = [3190, 5158, 7043];
const before = [1806, 1338, 4107];
const x = (i: number) => 96 + i * 228;
const y = (v: number) => 270 - v * 0.031;
const curve = (v: number[]) =>
  v.map((n, i) => (i ? `C${x(i) - 100} ${y(v[i - 1])} ${x(i - 1) + 128} ${y(n)} ${x(i)} ${y(n)}` : `M${x(0)} ${y(n)}`)).join("");
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function SalesChart() {
  return (
    <svg className="chart" viewBox="0 0 640 312" role="img" aria-label="Average sales per day in 2026 rose from $3,190 in January to August, to $5,158 in September and $7,043 from October to 16 December. The same periods of 2025 averaged $1,806, $1,338 and $4,107.">
      <defs>
        <linearGradient id="ln" x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#5b96ff" /><stop offset=".5" stopColor="#2fd695" /><stop offset="1" stopColor="#ffb52e" />
        </linearGradient>
        <linearGradient id="ar" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#2fd695" stopOpacity=".42" /><stop offset="1" stopColor="#2fd695" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 2000, 4000, 6000, 8000].map((v) => (
        <g key={v}>
          <path d={`M52 ${y(v)}H600`} stroke="currentColor" strokeOpacity=".14" />
          <text className="y" x="42" y={y(v) + 5} textAnchor="end">{v ? `$${v / 1000}K` : "0"}</text>
        </g>
      ))}
      <path className="late" d={`${curve(now)}L${x(2)} 270L${x(0)} 270Z`} fill="url(#ar)" />
      <path className="late" d={curve(before)} fill="none" stroke="#9fb4c9" strokeWidth="3" strokeDasharray="7 7" strokeLinecap="round" />
      <path className="line" d={curve(now)} pathLength="1" fill="none" stroke="url(#ln)" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      {labels.map((l, i) => (
        <g key={l}>
          <circle className="late" cx={x(i)} cy={y(before[i])} r="5" fill="#9fb4c9" />
          <circle className="late" cx={x(i)} cy={y(now[i])} r="7" fill="currentColor" />
          <text className="val late" x={x(i)} y={y(now[i]) - 17} textAnchor="middle">{usd(now[i])}</text>
          <text className="late" x={x(i)} y={y(before[i]) + 24} textAnchor="middle">{usd(before[i])}</text>
          <text x={x(i)} y="300" textAnchor="middle">{l}</text>
        </g>
      ))}
    </svg>
  );
}
