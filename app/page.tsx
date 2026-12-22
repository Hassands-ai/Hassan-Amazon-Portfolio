import Image from "next/image";
import Link from "next/link";
import CaseRow from "@/components/CaseRow";
import Closing from "@/components/Closing";
import MarketplaceList from "@/components/MarketplaceList";
import SearchTermSheet from "@/components/SearchTermSheet";
import { cases } from "@/data/cases";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Marketplace ads that earn their budget</h1>
            <p className="lead">
              I’m Hassan Iqbal. I manage PPC, listings and inventory for brands on Amazon and
              beyond, with five years of experience and a master’s in Data Science.
            </p>
            <div className="actions">
              <a className="btn btn-light" href={`https://wa.me/${site.whatsapp}`}>
                Message on WhatsApp
              </a>
              <Link className="btn btn-line" href="/case-studies">
                See case studies
              </Link>
            </div>
          </div>
          <SearchTermSheet />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Work with the numbers left in</h2>
              <p className="muted">
                Each study shows the problem, the decision and the screenshot or data behind it.
              </p>
            </div>
            <Link className="text-link" href="/case-studies">
              All {cases.length} case studies
            </Link>
          </div>
          <ul className="case-list">
            {cases.slice(0, 5).map((c) => (
              <CaseRow key={c.slug} item={c} />
            ))}
          </ul>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap about">
          <Image
            src="/hassan-iqbal.webp"
            width={1000}
            height={1333}
            alt="Hassan Iqbal in a navy suit, seated in an office"
            sizes="(max-width: 800px) 420px, 460px"
          />
          <div>
            <h2>One person who understands the ads and the stockroom</h2>
            <div className="stack" style={{ marginTop: 18 }}>
              <p>
                I started in wholesale and arbitrage, where a wrong price costs you the same day.
                Then came listings and catalog work, then full PPC ownership. Today I lead an
                operations and PPC team at Treszon.
              </p>
              <p>
                So when a campaign underperforms, I also check the price, the images, the variation
                setup and the days of stock left. The cause is often outside the ad account.
              </p>
            </div>
            <dl className="facts-line">
              <div>
                <dt>5 years</dt>
                <dd>in marketplace e-commerce</dd>
              </div>
              <div>
                <dt>Helium 10 certified</dt>
                <dd>Cerebro, Magnet and Adtomic</dd>
              </div>
              <div>
                <dt>MS Data Science</dt>
                <dd>University of Lahore, completed 2026</dd>
              </div>
              <div>
                <dt>Remote, worldwide</dt>
                <dd>or on-site in Lahore</dd>
              </div>
            </dl>
            <div className="actions">
              <Link className="btn btn-main" href="/experience">
                View experience
              </Link>
              <a className="btn btn-line" href={site.cv} download>
                Download CV
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Every marketplace has its own rules</h2>
              <p className="muted">
                How I approach each one, with a 30-day plan and a worked example. “Hands-on” means I
                have worked on it. “Playbook” means it is my plan for a launch there.
              </p>
            </div>
          </div>
          <MarketplaceList />
        </div>
      </section>

      <Closing />
    </>
  );
}
