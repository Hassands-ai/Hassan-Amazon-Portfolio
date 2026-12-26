import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Cta, Head, order, PageHero, Ticks } from "@/components/ui";
import Fix from "@/components/Fix";
import Trust from "@/components/Trust";
import { wa } from "@/data/site";
import { services, steps } from "@/data/content";

export const metadata: Metadata = { title: "Services", description: "Amazon PPC, listing optimization, product research, FBA, catalog and multi-channel support." };

export default function Services() {
  return (
    <>
      <PageHero title={<>Private label, <span className="grad">from idea to best seller.</span></>} text="Take one service, or have me run the whole brand: hunting, sourcing, listings, PPC and data. Remote worldwide, on-site in Lahore.">
        <Link href="/contact" className="btn btn-main">Discuss your project <ArrowRight className="go" size={19} /></Link>
        <Link href="/case-studies" className="btn btn-soft">View case studies</Link>
      </PageHero>
      <section className="sec alt">
        <div className="wrap">
          <Head title="What is holding your sales back?" text="Pick the closest one. You will see where I would start." />
          <Fix />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head kick="What I can help with" title="Services" />
          <div className="g3" style={{ "--min": "320px" } as React.CSSProperties}>
            {services.map(({ icon: Icon, ...s }, i) => (
              <div className="card" key={s.name} data-r="" style={order(i % 4)}>
                <span className={`ico ${s.tone}`}><Icon size={24} /></span><h3>{s.name}</h3><p>{s.text}</p><Ticks items={s.get} /><a className="more" href={wa(`Hi Hassan, I am interested in: ${s.name}. Here is my product or store link: `)}>Ask about this <ArrowRight size={18} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Trust alt />
      <section className="sec">
        <div className="wrap">
          <div className="head-row"><Head kick="How we would work" title="Simple and visible" /><Link className="btn btn-soft" href="/process">See the full process <ArrowRight className="go" size={19} /></Link></div>
          <ol className="steps">
            {steps.map(({ icon: Icon, ...s }, i) => (
              <li className="card" key={s.name} data-r="" style={order(i)}><span className="n" aria-hidden="true">{i + 1}</span><span className={`ico ${s.tone}`}><Icon size={24} /></span><h3>{s.name}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <Cta />
    </>
  );
}
