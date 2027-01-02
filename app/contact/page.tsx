import { Link2, Mail, MessageCircle, Plus } from "lucide-react";
import { NextSide } from "@/components/Sides";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Head, order, PageHero } from "@/components/ui";
import { faqs } from "@/data/content";
import { site, wa } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Hassan Iqbal about Amazon PPC and marketplace work by WhatsApp, email or LinkedIn." };

const ways = [
  { icon: MessageCircle, tone: "gr", name: "WhatsApp", value: site.phone, href: wa() },
  { icon: Mail, tone: "or", name: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Link2, tone: "", name: "LinkedIn", value: "hassan-iqbal-153346297", href: site.linkedin },
];

const send = [
  ["Your product or store link", "I can see the listing, price, reviews and rivals from the link alone."],
  ["One number that worries you", "ACoS, falling sales, aged stock or a low conversion rate. One is enough."],
  ["What you want next", "A launch, a cheaper ad account, a new marketplace or a second opinion."],
];

export default function Contact() {
  return (
    <>
      <PageHero side={<NextSide />} title={<>Tell me <span className="grad">what you sell.</span></>} text="A product link and one sentence about the problem is enough to start. I read every message myself." />
      <section className="sec alt">
        <div className="wrap split flip" style={{ alignItems: "start" }}>
          <div className="panel" data-r="left"><ContactForm /></div>
          <div className="ways">
            <h2 style={{ fontSize: "1.7rem", marginBottom: 8 }}>Or reach me directly</h2>
            {ways.map(({ icon: Icon, ...w }, i) => <a key={w.name} href={w.href} className="card way" data-r="right" style={order(i)}><span className={`ico ${w.tone}`}><Icon size={24} /></span><span><span className="muted">{w.name}</span><b>{w.value}</b></span></a>)}
            <p className="muted" style={{ marginTop: 10 }}>Based in Lahore, Pakistan (UTC+5). Open to remote roles and clients worldwide.</p>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head title="What to send me" text="None of it is required. Each one makes my first answer more useful." />
          <div className="g3">
            {send.map(([name, text], i) => <div className="card" key={name} data-r="" style={order(i)}><h3 style={{ marginTop: 0 }}>{name}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </section>
      <section className="sec alt">
        <div className="wrap">
          <Head center title="Before you message me" />
          <div className="faq">
            {faqs.map((f, i) => (
              <details key={f.q} data-r="" style={order(i % 3)} name="faq"><summary>{f.q} <Plus size={22} /></summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
