import { Download, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "CV", description: "Read or download the CV of Hassan Iqbal." };

export default function CV() {
  return (
    <>
      <PageHero ads={3} title={<>My CV, <span className="grad">in two pages.</span></>} text="PPC, marketplaces, experience and education.">
        <a className="btn btn-main" href={site.cv} download><Download size={19} /> Download CV</a>
        <a className="btn btn-soft" href={site.cv} target="_blank" rel="noopener">Open in browser <ExternalLink size={18} /></a>
      </PageHero>
      <section className="sec alt"><div className="wrap"><iframe className="cv-frame" src={`${site.cv}#view=FitH`} title="CV of Hassan Iqbal" /></div></section>
    </>
  );
}
