import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import Shots from "@/components/Shots";
import { CaseCard, Cover, Cta, Figure, Head, order, PageHero, Ticks } from "@/components/ui";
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
      <PageHero back={{ href: "/case-studies", label: "All case studies" }} title={item.title} text={item.summary}>
        <span className={item.kind === "Freelance project" ? "tag hands" : "tag sample"}>{item.kind}</span>
        <span className="tag">{item.context}</span>
      </PageHero>
      <div className="wrap" style={{ paddingBottom: 32 }}><div data-r="zoom" className="cover-wide"><Cover item={item} wide /></div></div>
      {item.kind === "Growth blueprint" && (
        <div className="wrap"><p className="notice">Growth blueprints are modelled plans. The brand is invented and the numbers show how I would approach the problem, not a past client result.</p></div>
      )}
      {item.facts.length > 0 && (
        <div className="wrap fig-strip" style={{ paddingBottom: 56 }}>
          {[item.figure, ...item.facts].map((f, i) => (
            <div className="card" key={f.label} data-r="" style={order(i)}><Figure value={f.value} label={f.label} /></div>
          ))}
        </div>
      )}
      <section className="sec alt">
        <div className="wrap article">
          <div>
            {item.sections.map((s, i) => (
              <Fragment key={s.heading}>
                <section data-r=""><h2>{s.heading}</h2>{s.body.map((p) => <p key={p} className="muted">{p}</p>)}</section>
                {i === 0 && item.plan && <section data-r=""><h2>The plan</h2><Ticks items={item.plan} /></section>}
              </Fragment>
            ))}
          </div>
          <aside>
            {item.sums && (
              <div className="card" data-r="right"><h3>The numbers</h3><table className="ledger num"><tbody>{item.sums.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div>
            )}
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
