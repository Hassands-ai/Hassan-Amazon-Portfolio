import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Closing from "@/components/Closing";
import { marketplaces } from "@/data/marketplaces";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return marketplaces.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = marketplaces.find((x) => x.slug === slug);
  return { title: m && `${m.name}: ${m.headline.toLowerCase()}`, description: m?.summary };
}

export default async function MarketplacePage({ params }: Props) {
  const { slug } = await params;
  const m = marketplaces.find((x) => x.slug === slug);
  if (!m) notFound();

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/marketplaces">
            All marketplaces
          </Link>
          <h1>
            {m.name}: {m.headline.charAt(0).toLowerCase() + m.headline.slice(1)}
          </h1>
          <p className="lead">{m.summary}</p>
          <p className="meta">
            {m.basis}. {m.basisNote}
          </p>
        </div>
      </header>
      <section className="band">
        <div className="wrap two">
          {m.different.map((d) => (
            <div key={d.heading}>
              <h2 style={{ fontSize: "1.5rem" }}>{d.heading}</h2>
              <p>{d.body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="band mist">
        <div className="wrap example">
          <div>
            <h2>{m.example.title}</h2>
            <p className="muted" style={{ marginTop: 12 }}>{m.example.intro}</p>
            <p style={{ marginTop: 18, fontWeight: 560 }}>{m.example.result}</p>
          </div>
          {m.arabic ? (
            <div className="titles">
              <p>{m.arabic.en}</p>
              <p lang="ar" dir="rtl">{m.arabic.ar}</p>
            </div>
          ) : (
            <table className="num">
              <tbody>
                {m.example.rows.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 style={{ marginBottom: 26 }}>The first 30 days</h2>
          <ol className="plan">
            {m.plan.map((p) => (
              <li key={p.when}>
                <strong>{p.when}</strong>
                <span>{p.what}</span>
              </li>
            ))}
          </ol>
          {m.sources && (
            <p className="sources" style={{ marginTop: 34 }}>
              Platform rules checked in December 2026:{" "}
              {m.sources.map((s, i) => (
                <span key={s.href}>
                  {i > 0 && ", "}
                  <a href={s.href}>{s.label}</a>
                </span>
              ))}
              . They can change.
            </p>
          )}
        </div>
      </section>
      <Closing />
    </>
  );
}
