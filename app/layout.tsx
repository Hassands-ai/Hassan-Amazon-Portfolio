import { MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import Effects from "@/components/Effects";
import Navbar from "@/components/Navbar";
import { site } from "@/data/site";
import "./globals.css";

const body = localFont({ src: "./fonts/body.woff2", weight: "100 900", variable: "--font-body" });
const display = localFont({ src: "./fonts/display.woff2", weight: "200 800", variable: "--font-display" });
const signature = localFont({ src: "./fonts/signature.woff2", weight: "400", variable: "--font-sign", adjustFontFallback: false });

const description =
  "Amazon private label specialist: product hunting, sourcing, listings, PPC and data science. 15+ accounts managed across the USA, UK, Europe, UAE and Saudi Arabia.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.role}`, template: `%s | ${site.name}` },
  description,
  openGraph: { type: "website", siteName: site.name, description },
  twitter: { card: "summary_large_image" },
};

const person = {
  "@context": "https://schema.org", "@type": "Person", name: site.name, jobTitle: site.role,
  url: site.url, email: site.email, sameAs: [site.linkedin],
};

const setup = `document.documentElement.classList.add("js");try{document.documentElement.dataset.theme=localStorage.getItem("portfolio-theme-v4")||"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

const columns = [
  { title: "Explore", links: [["About", "/about"], ["Services", "/services"], ["Case Studies", "/case-studies"], ["Results", "/results"]] },
  { title: "Details", links: [["Marketplaces", "/marketplaces"], ["Process", "/process"], ["Skills", "/skills"], ["Experience", "/experience"]] },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setup }} />
      </head>
      <body className={`${body.variable} ${display.variable} ${signature.variable}`}>
        <a className="skip" href="#main">Skip to content</a>
        <Effects />
        <Navbar />
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap">
            <div className="foot-grid">
              <div>
                <Link href="/" className="brand">
                  <span className="mono">HI</span> {site.name}
                </Link>
                <p style={{ maxWidth: "38ch" }}>
                  I help sellers find, launch and grow private label products on Amazon. Based in Lahore, working with clients worldwide.
                </p>
              </div>
              {columns.map((c) => (
                <div key={c.title}>
                  <h3>{c.title}</h3>
                  <ul>
                    {c.links.map(([label, href]) => (
                      <li key={href}><Link href={href}>{label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <h3>Get in touch</h3>
                <ul>
                  <li><Link href="/contact">Contact</Link></li>
                  <li><a href={`https://wa.me/${site.whatsapp}`}>WhatsApp</a></li>
                  <li><a href={`mailto:${site.email}`}>Email</a></li>
                  <li><a href={site.linkedin}>LinkedIn</a></li>
                  <li><Link href="/cv">CV</Link></li>
                </ul>
              </div>
            </div>
            <p className="end">© 2026 Hassan Iqbal</p>
          </div>
        </footer>
        <a className="fab" href={`https://wa.me/${site.whatsapp}`} aria-label="Message Hassan on WhatsApp">
          <MessageCircle size={27} />
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
