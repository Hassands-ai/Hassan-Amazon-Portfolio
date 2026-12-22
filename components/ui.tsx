import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { CaseStudy } from "@/data/cases";
import { site } from "@/data/site";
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
  return (
    <div className={center ? "head center" : "head"} data-r="">
      {kick && <p className="kick">{kick}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({
  title,
  text,
  back,
  photo,
  children,
}: {
  title: ReactNode;
  text: string;
  back?: { href: string; label: string };
  photo?: boolean;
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
        {photo && (
          <Image className="rise" src="/hassan-cutout.webp" width={963} height={1086} alt="Hassan Iqbal" sizes="310px" priority />
        )}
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

export function CaseCard({ item, i = 0, pop }: { item: CaseStudy; i?: number; pop?: boolean }) {
  const img = item.images[0];
  return (
    <Link
      href={`/case-studies/${item.slug}`}
      className={pop ? "card case pop" : "card case"}
      data-r={pop ? undefined : ""}
      style={order(i)}
    >
      <div className="shot">
        {img ? (
          <Image src={img.src} width={img.w} height={img.h} alt="" sizes="(max-width: 760px) 92vw, 400px" />
        ) : (
          <div className="donut">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="46" fill="none" stroke="#ff8f2b" strokeWidth="20" />
              <circle cx="60" cy="60" r="46" fill="none" stroke="#1f5eff" strokeWidth="20" pathLength="100" strokeDasharray="79.2 100" transform="rotate(-90 60 60)" />
            </svg>
            <div>
              <b>79% organic</b>
              <span className="muted">21% from ads</span>
            </div>
          </div>
        )}
      </div>
      <div className="in">
        <span className="tag">{item.area}</span>
        <p className="big grad">{item.figure.value}</p>
        <p className="lab">{item.figure.label}</p>
        <h3>{item.title}</h3>
        <p className="muted" style={{ marginTop: 8 }}>{item.summary}</p>
        <span className="more">
          Read case study <ArrowRight size={18} />
        </span>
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
          <Image src="/hassan-cutout.webp" width={963} height={1086} alt="" sizes="370px" />
        </div>
      </div>
    </section>
  );
}
