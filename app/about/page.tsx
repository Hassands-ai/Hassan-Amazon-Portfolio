import { ArrowRight, Brain, Calculator, LineChart, PackageCheck, Users } from "lucide-react";
import { ProofSide } from "@/components/Sides";
import type { Metadata } from "next";
import Link from "next/link";
import Badge from "@/components/Badge";
import { Cta, Head, order, PageHero } from "@/components/ui";
import Shots from "@/components/Shots";
import { screens } from "@/data/all";
import { principles } from "@/data/content";

export const metadata: Metadata = { title: "About", description: "Hassan Iqbal: five years in marketplace e-commerce, with degrees in Mathematics and Data Science." };

const story = [
  { icon: Calculator, tone: "", when: "2019 to 2023", name: "Mathematics", text: "A BS in Mathematics taught me to trust a calculation over a hunch." },
  { icon: PackageCheck, tone: "or", when: "2022", name: "Wholesale and arbitrage", text: "I learned pricing, sourcing and the Buy Box while buying real stock with real margins." },
  { icon: LineChart, tone: "cy", when: "2023 to 2026", name: "Listings, then PPC", text: "Catalog and SEO work first, then full ownership of ads, launches and FBA for a brand." },
  { icon: Users, tone: "vi", when: "2026", name: "Leading a team", text: "I now lead operations and PPC at Treszon, and train interns in Amazon private label." },
  { icon: Brain, tone: "gr", when: "2025 to 2026", name: "Data Science", text: "An MS from the University of Lahore, so I can build the analysis as well as read it." },
];

export default function About() {
  return (
    <>
      <PageHero side={<ProofSide />} title={<>Amazon expertise, <span className="grad">strengthened by data.</span></>} text="I’m Hassan Iqbal. I help sellers build private label brands, from the first product idea to ads that pay, and I use data science to make the decisions.">
        <Link href="/services" className="btn btn-main">Explore services <ArrowRight className="go" size={19} /></Link>
        <Link href="/contact" className="btn btn-soft">Start a conversation</Link>
      </PageHero>
      <section className="sec alt">
        <div className="wrap split flip">
          <div data-r="left">
            <div className="head" style={{ marginBottom: 22 }}><p className="kick">Who you work with</p><h2>More than running campaigns</h2></div>
            <div className="prose muted">
              <p>A campaign can only do so much for a listing with weak images or a product that runs out of stock. That is why I look at the whole account before I touch a bid.</p>
              <p>My background covers each side of it: buying stock, writing listings, managing ads, planning shipments and leading the people who do that work.</p>
              <p>Data Science adds the last piece. I can take a messy export, clean it in Python and show you which decision it points to.</p>
            </div>
          </div>
          <div data-r="right"><Badge /></div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head kick="How I think" title="Four principles behind the work" />
          <div className="g4">
            {principles.map(({ icon: Icon, ...p }, i) => (
              <div className="card" key={p.name} data-r="" style={order(i)}><span className={`ico ${p.tone}`}><Icon size={24} /></span><h3>{p.name}</h3><p>{p.text}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec alt">
        <div className="wrap" style={{ maxWidth: 960 }}>
          <Head kick="My path" title="From maths to marketplaces" />
          <ol className="time">
            {story.map(({ icon: Icon, ...s }) => (
              <li key={s.name} data-r="">
                <span className={`ico ${s.tone}`}><Icon size={24} /></span>
                <div className="card"><p className="when">{s.when}</p><h3>{s.name}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head title="From my own desk" text="The research sheets I fill in before a product or a listing gets a yes." />
          <Shots wall images={screens("research-titanium", "keyword-research")} />
        </div>
      </section>
      <Cta title="Let’s talk about your brand" text="Tell me where it is today and where you want it to be. I’ll tell you what I would do first." />
    </>
  );
}
