import { Lightbulb, Rocket, Search, Wrench } from "lucide-react";
import { OtherSide } from "@/components/Sides";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cta, Head, order, PageHero } from "@/components/ui";
import { marketplaces } from "@/data/marketplaces";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return marketplaces.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = marketplaces.find((x) => x.slug === slug);
  return { title: m && `${m.name} plan`, description: m?.summary };
}

const marks = [{ Icon: Search, tone: "" }, { Icon: Wrench, tone: "or" }, { Icon: Rocket, tone: "gr" }];

export default async function MarketplacePage({ params }: Props) {
  const { slug } = await params;
  const m = marketplaces.find((x) => x.slug === slug);
  if (!m) notFound();
  return (
    <>
      <PageHero side={<OtherSide slug={m.slug} />} back={{ href: "/marketplaces", label: "All marketplaces" }} title={<><span className="grad">{m.name}.</span> {m.headline}</>} text={m.summary}>
        <span className="tag hands">Hands-on</span>
        <span className="tag">{m.basisNote}</span>
      </PageHero>
      <section className="sec alt">
        <div className="wrap">
          <Head title={`What is different on ${m.name}`} />
          <div className="g2">
            {m.different.map((d, i) => <div className="card" key={d.heading} data-r="" style={order(i)}><span className={i ? "ico cy" : "ico vi"}><Lightbulb size={24} /></span><h3>{d.heading}</h3><p>{d.body}</p></div>)}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div data-r="left"><div className="head"><p className="kick">Worked example</p><h2>{m.example.title}</h2><p>{m.example.intro}</p></div><p className="proof" style={{ margin: 0 }}>{m.example.result}</p></div>
          <div className="card" data-r="right">
            {m.arabic ? <div className="titles"><p>{m.arabic.en}</p><p lang="ar" dir="rtl">{m.arabic.ar}</p></div> : (
              <table className="ledger num"><tbody>{m.example.rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
            )}
          </div>
        </div>
      </section>
      <section className="sec alt">
        <div className="wrap" style={{ maxWidth: 960 }}>
          <Head title="The first 30 days" />
          <ol className="time">
            {m.plan.map((p, i) => { const { Icon, tone } = marks[i]; return (
              <li key={p.when} data-r=""><span className={`ico ${tone}`}><Icon size={24} /></span><div className="card"><p className="when">{p.when}</p><p>{p.what}</p></div></li>
            ); })}
          </ol>
          {m.sources && <p className="src muted" style={{ marginTop: 32 }}>Platform rules checked in December 2026: {m.sources.map((s, i) => <span key={s.href}>{i > 0 && ", "}<a href={s.href}>{s.label}</a></span>)}. They can change.</p>}
        </div>
      </section>
      <Cta title="Want this plan for your product?" text="Send me the link and I’ll tell you what I would change on this marketplace first." />
    </>
  );
}
