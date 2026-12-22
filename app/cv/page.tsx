import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "CV", description: "Read or download the CV of Hassan Iqbal." };

export default function CV() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>CV</h1>
          <p className="lead">Two pages covering PPC, marketplaces, experience and education.</p>
          <div className="actions" style={{ marginTop: 28 }}>
            <a className="btn btn-light" href={site.cv} download>
              Download CV
            </a>
            <a className="btn btn-line" href={site.cv} target="_blank" rel="noopener">
              Open in browser
            </a>
          </div>
        </div>
      </header>
      <section className="wrap" style={{ paddingBlock: 48 }}>
        <iframe className="cv-frame" src={`${site.cv}#view=FitH`} title="CV of Hassan Iqbal" />
      </section>
    </>
  );
}
