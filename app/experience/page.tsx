import { Download, FileText, GraduationCap, Megaphone, ShoppingCart, Users } from "lucide-react";
import type { Metadata } from "next";
import { Cta, Head, order, PageHero, Ticks } from "@/components/ui";
import { education, jobs, site } from "@/data/site";

export const metadata: Metadata = { title: "Experience", description: "Five years in marketplace e-commerce: PPC, listings, wholesale and operations. MS Data Science, BS Mathematics." };

const marks = [{ Icon: Users, tone: "" }, { Icon: Megaphone, tone: "or" }, { Icon: FileText, tone: "cy" }, { Icon: ShoppingCart, tone: "vi" }];

export default function Experience() {
  return (
    <>
      <PageHero title={<>5 years of <span className="grad">marketplace experience.</span></>} text="From wholesale buying to listings, to PPC, to leading a team. I currently manage 15+ accounts across the USA, UK, Europe, UAE and Saudi Arabia.">
        <a href={site.cv} download className="btn btn-main"><Download size={19} /> Download CV</a>
      </PageHero>
      <section className="sec alt">
        <div className="wrap" style={{ maxWidth: 1000 }}>
          <Head title="Work" />
          <ol className="time">
            {jobs.map((j, i) => { const { Icon, tone } = marks[i]; return (
              <li key={j.company} data-r=""><span className={`ico ${tone}`}><Icon size={24} /></span><div className="card"><p className="when">{j.dates}</p><h3>{j.title}</h3><p>{[j.company, j.place].filter(Boolean).join(", ")}</p><Ticks items={j.points} /></div></li>
            ); })}
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head title="Education" />
          <div className="g2">
            {education.map((e, i) => <div className="card" key={e.degree} data-r="" style={order(i)}><span className={i ? "ico cy" : "ico"}><GraduationCap size={25} /></span><h3 style={{ fontSize: "1.5rem" }}>{e.degree}</h3><p>{e.school}</p><p className="muted">{e.dates}</p><span className="tag hands" style={{ marginTop: 16 }}>{e.note}</span></div>)}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
