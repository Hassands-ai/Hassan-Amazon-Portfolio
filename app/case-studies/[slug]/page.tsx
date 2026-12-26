import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import Shots from "@/components/Shots";
import { CaseCard, Cta, Figure, Head, order, PageHero } from "@/components/ui";
import { cases } from "@/data/all";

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
  const at = cases.findIndex((c) => c.slug === slug);
  if (at < 0) notFound();
  const item = cases[at];
  const next = [1, 2, 3].map((n) => cases[(at + n) % cases.length]);
  const max = Math.max(...(item.bars?.rows.map((r) => r.value) ?? [1]));

  return (
    <>
      <PageHero back={{ href: "/case-studies", label: "All case studies" }} title={item.title} text={item.summary} side={item.images[0] && <Shots images={item.images.slice(0, 1).map((m) => ({ ...m, detail: undefined }))} />}>
        <span className={item.kind === "Freelance project" ? "tag hands" : "tag sample"}>{item.kind}</span>
        <span className="tag">{item.context}</span>
      </PageHero>
      {item.facts.length > 0 && (
        <div className={`wrap fig-strip lv-${item.area.toLowerCase()}`} data-level={item.area.toLowerCase()} style={{ paddingBottom: 56 }}>
          {[item.figure, ...item.facts].map((f, i) => (
            <div className="card" key={f.label} data-r="" style={order(i)}><Figure value={f.value} label={f.label} /></div>
          ))}
        </div>
      )}
      <section className="sec alt">
        <div className="wrap article">
          <div>
            {item.sections.map((s) => (
              <Fragment key={s.heading}>
                <section data-r=""><h2>{s.heading}</h2>{s.body.map((p) => <p key={p} className="muted">{p}</p>)}</section>
              </Fragment>
            ))}
          </div>
          <aside>
            {item.bars && (
              <div className="card num" data-r="right">
                <h3>{item.bars.title}</h3>
                {item.bars.rows.map((r) => (
                  <div className="bar" key={r.label}>
                    <div className="bar-top"><span>{r.label}</span><b>{r.display}</b></div>
                    <div className={`bar-fill ${r.tone}`} style={{ width: `${(r.value / max) * 100}%` }} />
                  </div>
                ))}
              </div>
            )}
            {item.note && <div className="card" data-r="right"><h3>Worth knowing</h3><p>{item.note}</p></div>}
          </aside>
        </div>
      </section>
      {item.images.length > 0 && <section className="sec"><div className="wrap"><Head center title="The evidence" /><Shots images={item.images} /></div></section>}
      <section className={item.images.length ? "sec alt" : "sec"}>
        <div className="wrap"><Head title="More case studies" /><div className="g3">{next.map((c, i) => <CaseCard key={c.slug} item={c} i={i} />)}</div></div>
      </section>
      <Cta />
    </>
  );
}
