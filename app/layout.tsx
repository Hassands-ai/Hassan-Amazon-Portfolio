import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import Header from "@/components/Header";
import { nav, site } from "@/data/site";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const description =
  "Amazon PPC, listings and inventory for marketplace brands. Five years of experience across Amazon, Walmart, eBay, TikTok Shop and Temu.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.role}`, template: `%s | ${site.name}` },
  description,
  openGraph: { type: "website", siteName: site.name, description },
  twitter: { card: "summary_large_image" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: site.email,
  sameAs: [site.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap">
            <span>
              {site.name}, Lahore. Available worldwide for remote work.
            </span>
            <nav aria-label="Footer">
              {nav.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
              <a href={site.linkedin}>LinkedIn</a>
              <a href={`mailto:${site.email}`}>Email</a>
            </nav>
          </div>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  );
}
