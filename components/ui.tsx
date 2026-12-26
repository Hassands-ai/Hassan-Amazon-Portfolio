import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Case } from "@/data/all";
import { wa } from "@/data/site";
import Counter from "./Counter";

export const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function Aura() {
  return (
    <div className="aura" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

export function Head({ kick, title, text, center }: { kick?: string; title: ReactNode; text?: string; center?: boolean }) {
  let w = 0;
  return (
    <div className={center ? "head center" : "head"} data-r="">
      {kick && <p className="kick">{kick}</p>}
      <h2>
        {typeof title === "string"
          ? title.split(" ").map((t, i) => (
              <span key={i}><span className="word" style={order(w++)}><span>{t}</span></span>{" "}</span>
            ))
          : title}
      </h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({
  title,
  text,
  back,
  side,
  children,
}: {
  title: ReactNode;
  text: string;
  back?: { href: string; label: string };
  side?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="phero">
      <Aura />
      <div className="wrap phero-grid">
        <div>
          {back && (
            <Link className="back" href={back.href}>
              <ArrowLeft size={18} /> {back.label}
            </Link>
          )}
          <h1 className="rise">{title}</h1>
          <p className="lead rise" style={order(1)}>
            {text}
          </p>
          {children && (
            <div className="acts rise" style={order(2)}>
              {children}
            </div>
          )}
        </div>
        <div className="phero-side rise" style={order(2)}>{side ?? <ProofCard />}</div>
      </div>
    </section>
  );
}

const proof = [
  ["$1.47M", "sales in one USA account, 2026", "usa-account-1-47m", "advertising"],
  ["16.92%", "ACoS on $483K of ad sales", "amazon-ads-483k", "listings"],
  ["4.8 / 5", "seller rating from 954 US buyers", "seller-feedback", "research"],
  ["0.26%", "order defect rate, limit 1%", "account-health", "operations"],
];

/** Four real results beside every page title, each linked to its screenshot. */
function ProofCard() {
  return (
    <ul className="proofs">
      {proof.map(([v, l, s, lv]) => (
        <li key={s} className={`lv-${lv}`}><Link href={`/case-studies/${s}`}><b className="num">{v}</b><span>{l}</span><ArrowRight size={18} /></Link></li>
      ))}
    </ul>
  );
}

const after = ["You send a product or store link", "I look at the listing, price and visible ads", "You hear what I would fix first"];

export function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="ticks">
      {items.map((t) => (
        <li key={t}>
          <Check size={18} strokeWidth={3} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Shows the study’s own screen, or its chart when there is none. */
function Visual({ item, sizes }: { item: Case; sizes: string }) {
  const shot = item.images[0];
  if (shot)
    return (
      <div className="win">
        <div className="win-bar"><i /><i /><i /><span>{item.channel}</span></div>
        <Image src={shot.src} width={shot.w} height={shot.h} alt="" sizes={sizes} />
      </div>
    );
  const max = Math.max(...(item.bars?.rows.map((r) => r.value) ?? [1]));
  return (
    <div className="cover-bars" aria-hidden="true">
      {item.bars?.rows.slice(0, 4).map((r) => (
        <div key={r.label}>
          <p><span>{r.label}</span><b className="num">{r.display}</b></p>
          <i className={r.tone} style={{ width: `${Math.max(6, (r.value / max) * 100)}%` }} />
        </div>
      ))}
    </div>
  );
}

export function Cover({ item }: { item: Case }) {
  return (
    <div className="cover">
      <div className="cover-top"><Visual item={item} sizes="(max-width: 760px) 100vw, 700px" /></div>
      <p className="cover-n"><b className="num">{item.figure.value}</b><span>{item.figure.label}</span></p>
    </div>
  );
}

/** Large project panels that stack over each other while scrolling. */
export function Stack({ items }: { items: { item: Case; skill: string; value?: string; label?: string }[] }) {
  return (
    <ol className="stack">
      {items.map(({ item, skill, value, label }, i) => (
        <li key={item.slug} className={`lv-${item.area.toLowerCase()}`} data-level={item.area.toLowerCase()} style={order(i)}>
          <Link href={`/case-studies/${item.slug}`}>
            <div className="stack-copy">
              <span className="stack-skill">{skill}</span>
              <p className="stack-n"><Counter value={value ?? item.figure.value} /></p>
              <p className="stack-l">{label ?? item.figure.label}</p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <span className="more">Read case study <ArrowRight size={19} /></span>
            </div>
            <div className="stack-view"><Visual item={item} sizes="(max-width: 900px) 150vw, 900px" /></div>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function CaseCard({ item, i = 0, pop, lead }: { item: Case; i?: number; pop?: boolean; lead?: boolean }) {
  return (
    <Link
      href={`/case-studies/${item.slug}`}
      className={["card case tilt", `lv-${item.area.toLowerCase()}`, pop && "pop", lead && "lead-case"].filter(Boolean).join(" ")}
      data-r={pop ? undefined : ""}
      style={order(i)}
    >
      <Cover item={item} />
      <div className="in">
        <p className="tags-row"><span className={item.kind === "Freelance project" ? "tag hands" : "tag sample"}>{item.kind}</span><span className="tag">{item.channel}</span></p>
        <h3>{item.title}</h3>
        <p className="muted">{item.summary}</p>
        {lead && (
          <ul className="lead-facts num">
            {item.facts.slice(0, 4).map((f) => <li key={f.label}><b>{f.value}</b><span>{f.label}</span></li>)}
          </ul>
        )}
        <span className="more">Read case study <ArrowRight size={18} /></span>
      </div>
    </Link>
  );
}

export function Figure({ value, label }: { value: string; label: string }) {
  return (
    <>
      <p className="big grad">
        <Counter value={value} />
      </p>
      <p className="muted">{label}</p>
    </>
  );
}

export function Cta({
  title = "Have a product that should be selling more?",
  text = "Send me the link. I’ll reply with the first things I would check on the listing and the ads.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="cta" data-r="zoom">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
            <div className="acts">
              <a className="btn btn-white" href={wa()}>
                <MessageCircle size={19} /> Send my product link
              </a>
              <Link className="btn btn-ghost" href="/contact">
                Contact form
              </Link>
            </div>
          </div>
          <div className="cta-next">
            <h3>What happens next</h3>
            <ol>{after.map((a, i) => <li key={a}><b>{i + 1}</b>{a}</li>)}</ol>
            <p className="sign" aria-hidden="true">Hassan Iqbal</p>
          </div>
        </div>
      </div>
    </section>
  );
}
