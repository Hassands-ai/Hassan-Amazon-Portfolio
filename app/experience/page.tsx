import { Download, GraduationCap } from "lucide-react";
import { RingSide } from "@/components/Sides";
import type { Metadata } from "next";
import Career from "@/components/Career";
import { Cta, Head, order, PageHero } from "@/components/ui";
import { education, site, skills } from "@/data/site";

export const metadata: Metadata = { title: "Experience", description: "Five years in marketplace e-commerce: PPC, listings, wholesale and operations. MS Data Science, BS Mathematics." };

export default function Experience() {
  return (
    <>
      <PageHero side={<RingSide />} title={<>5 years of <span className="grad">marketplace experience.</span></>} text="From wholesale buying to listings, to PPC, to leading a team. I currently manage 15+ accounts across the USA, UK, Europe, UAE and Saudi Arabia.">
        <a href={site.cv} download className="btn btn-main"><Download size={19} /> Download CV</a>
      </PageHero>
      <section className="sec alt">
        <div className="wrap">
          <Head title="Five years, role by role" text="Select a role to see what I handled there." />
          <Career />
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
      <section className="sec alt">
        <div className="wrap">
          <Head title="What five years adds up to" text="The work I can take on from day one, and the tools I use for it." />
          <dl className="skillset">{skills.map((s) => <div key={s.name} data-r=""><dt>{s.name}</dt><dd>{s.items}.</dd></div>)}</dl>
        </div>
      </section>
      <Cta title="Hiring, or need a freelancer?" text="I’m open to remote roles and client projects. Tell me what you need handled." />
    </>
  );
}
