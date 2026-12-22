import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Case } from "@/data/all";
import { site } from "@/data/site";
import { AdFan } from "./Ads";
import Art from "./Art";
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
  ads,
  children,
}: {
  title: ReactNode;
  text: string;
  back?: { href: string; label: string };
  ads?: number;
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
        {ads !== undefined && <AdFan from={ads} />}
      </div>
    </section>
  );
}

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

export function Cover({ item }: { item: Case }) {
  return (
    <div className={`cover hue-${item.hue}`}>
      <div>
        <span className="cover-ch">{item.channel}</span>
        <p className="cover-n num">{item.figure.value}</p>
      </div>
      <Art name={item.art} />
    </div>
  );
}

export function CaseCard({ item, i = 0, pop }: { item: Case; i?: number; pop?: boolean }) {
  return (
    <Link
      href={`/case-studies/${item.slug}`}
      className={pop ? "card case tilt pop" : "card case tilt"}
      data-r={pop ? undefined : ""}
      style={order(i)}
    >
      <Cover item={item} />
      <div className="in">
        <span className={item.kind === "Client work" ? "tag hands" : "tag sample"}>{item.kind}</span>
        <p className="lab">{item.figure.label}</p>
        <h3>{item.title}</h3>
        <p className="muted" style={{ marginTop: 8 }}>{item.summary}</p>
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
              <a className="btn btn-white" href={`https://wa.me/${site.whatsapp}`}>
                <MessageCircle size={19} /> Message on WhatsApp
              </a>
              <Link className="btn btn-ghost" href="/contact">
                Contact form
              </Link>
            </div>
          </div>
          <AdFan from={3} />
        </div>
      </div>
    </section>
  );
}
