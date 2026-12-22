import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Closing from "@/components/Closing";
import { cases } from "@/data/cases";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = cases.find((c) => c.slug === slug);
  return { title: item?.title, description: item?.summary };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const index = cases.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const item = cases[index];
  const next = cases[(index + 1) % cases.length];
  const max = Math.max(...(item.bars?.rows.map((r) => r.value) ?? [1]));

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/case-studies">
            All case studies
          </Link>
          <h1>{item.title}</h1>
          <p className="lead">{item.summary}</p>
          <p className="meta">{item.context}</p>
        </div>
      </header>
      <div className="wrap">
        {item.facts.length > 0 && (
          <dl className="fact-strip num">
            {[item.figure, ...item.facts].map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <article className="article">
          {item.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
          {item.bars && (
            <div className="bars num">
              <h3>{item.bars.title}</h3>
              {item.bars.rows.map((r) => (
                <div className="bar" key={r.label}>
                  <div className="bar-top">
                    <span>{r.label}</span>
                    <b>{r.display}</b>
                  </div>
                  <div className={`bar-fill ${r.tone}`} style={{ width: `${(r.value / max) * 100}%` }} />
                </div>
              ))}
            </div>
          )}
          {item.note && <p className="note">{item.note}</p>}
        </article>
        {item.images.length > 0 && (
          <div className="evidence">
            {item.images.map((img) => (
              <figure key={img.src}>
                <a href={img.src} target="_blank" rel="noopener" aria-label={`Open full size: ${img.caption}`}>
                  <Image src={img.src} width={img.w} height={img.h} alt={img.alt} sizes="(max-width: 1228px) 95vw, 1180px" />
                </a>
                <figcaption>{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
      <section className="band mist" style={{ paddingBlock: 44 }}>
        <div className="wrap next">
          <div>
            <p className="muted">Next case study</p>
            <h3>{next.title}</h3>
          </div>
          <Link className="btn btn-main" href={`/case-studies/${next.slug}`}>
            Read next
          </Link>
        </div>
      </section>
      <Closing />
    </>
  );
}
