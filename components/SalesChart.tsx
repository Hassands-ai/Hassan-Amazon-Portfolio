// Monthly values are read from the Amazon Ads console chart, so they are approximate.
const pts: [string, number][] = [["Jan", 20], ["Feb", 32], ["Mar", 49], ["Apr", 67], ["May", 92], ["Jun", 95], ["Jul", 77], ["Aug", 57]];
const x = (i: number) => 48 + i * 82;
const y = (v: number) => 262 - v * 2.2;
const line = pts.map(([, v], i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join("");

export default function SalesChart() {
  return (
    <svg className="chart" viewBox="-14 0 684 300" role="img" aria-label="Monthly ad sales rose from about $20K in January to about $95K in June 2026, then eased to about $57K by 23 August">
      <defs>
        <linearGradient id="ln" x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#5b96ff" /><stop offset=".5" stopColor="#2fd695" /><stop offset="1" stopColor="#ffb52e" />
        </linearGradient>
        <linearGradient id="ar" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#2fd695" stopOpacity=".42" /><stop offset="1" stopColor="#2fd695" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 50, 100].map((v) => (
        <g key={v}>
          <path d={`M48 ${y(v)}H640`} stroke="#fff" strokeOpacity=".1" />
          <text className="y" x="38" y={y(v) + 5} textAnchor="end">{v ? `$${v}K` : "0"}</text>
        </g>
      ))}
      <path className="late" d={`${line}L${x(7)} 262L48 262Z`} fill="url(#ar)" />
      <path className="line" d={line} pathLength="1" fill="none" stroke="url(#ln)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map(([m, v], i) => (
        <g key={m}>
          <circle className="late" cx={x(i)} cy={y(v)} r="6" fill="#fff" />
          <text x={x(i)} y="289" textAnchor="middle">{m}</text>
        </g>
      ))}
      <text className="val late" x={x(5)} y={y(95) - 17} textAnchor="middle">about $95K</text>
    </svg>
  );
}
