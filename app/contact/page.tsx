import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Hassan Iqbal about Amazon PPC and marketplace work by WhatsApp, email or LinkedIn.",
};

export default function Contact() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Tell me what you sell</h1>
          <p className="lead">
            A product link and one sentence about the problem is enough to start.
          </p>
        </div>
      </header>
      <section className="band">
        <div className="wrap contact-grid">
          <ContactForm />
          <div>
            <h2 style={{ fontSize: "1.5rem", marginBottom: 20 }}>Or reach me directly</h2>
            <ul className="ways">
              <li>
                <p className="muted">WhatsApp</p>
                <a href={`https://wa.me/${site.whatsapp}`}>{site.phone}</a>
              </li>
              <li>
                <p className="muted">Email</p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <p className="muted">LinkedIn</p>
                <a href={site.linkedin}>hassaniqbal-153346297</a>
              </li>
            </ul>
            <p className="muted" style={{ marginTop: 24 }}>
              Based in Lahore, Pakistan (UTC+5). Open to remote roles and clients worldwide.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
