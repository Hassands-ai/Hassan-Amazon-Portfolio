import { Link2, Mail, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { order, PageHero } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Hassan Iqbal about Amazon PPC and marketplace work by WhatsApp, email or LinkedIn." };

const ways = [
  { icon: MessageCircle, tone: "gr", name: "WhatsApp", value: site.phone, href: `https://wa.me/${site.whatsapp}` },
  { icon: Mail, tone: "or", name: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Link2, tone: "", name: "LinkedIn", value: "hassan-iqbal-153346297", href: site.linkedin },
];

export default function Contact() {
  return (
    <>
      <PageHero ads={6} title={<>Tell me <span className="grad">what you sell.</span></>} text="A product link and one sentence about the problem is enough to start." />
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
    </>
  );
}
