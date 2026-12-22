import Link from "next/link";
import type { CaseStudy } from "@/data/cases";

export default function CaseRow({ item }: { item: CaseStudy }) {
  return (
    <li>
      <Link href={`/case-studies/${item.slug}`} className="case-row">
        <div className="fig">
          <strong className="num">{item.figure.value}</strong>
          <span>{item.figure.label}</span>
        </div>
        <div>
          <h3>{item.title}</h3>
          <p>{item.summary}</p>
        </div>
        <div className="ctx">{item.context}</div>
      </Link>
    </li>
  );
}
