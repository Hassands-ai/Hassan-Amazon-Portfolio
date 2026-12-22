import type { Metadata } from "next";
import Closing from "@/components/Closing";
import { education, jobs, site, skills } from "@/data/site";

export const metadata: Metadata = {
  title: "Experience",
  description: "Five years in marketplace e-commerce: PPC, listings, wholesale and operations. MS Data Science, BS Mathematics.",
};

export default function Experience() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Five years in marketplace e-commerce</h1>
          <p className="lead">
            From wholesale buying to listings, to PPC, to leading a team. Backed by degrees in
            Mathematics and Data Science.
          </p>
          <div className="actions" style={{ marginTop: 28 }}>
            <a className="btn btn-light" href={site.cv} download>
              Download CV
            </a>
          </div>
        </div>
      </header>
      <section className="band">
        <div className="wrap">
          <h2 style={{ marginBottom: 28 }}>Work</h2>
          {jobs.map((j) => (
            <div className="job" key={j.company}>
              <p className="muted">{j.dates}</p>
              <div>
                <h3>{j.title}</h3>
                <p className="muted">{[j.company, j.place].filter(Boolean).join(", ")}</p>
                <ul>
                  {j.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="band mist">
        <div className="wrap">
          <h2 style={{ marginBottom: 28 }}>Education</h2>
          {education.map((e) => (
            <div className="job" key={e.degree} style={{ paddingBlock: 24 }}>
              <p className="muted">{e.dates}</p>
              <div>
                <h3>{e.degree}</h3>
                <p className="muted">
                  {e.school}. {e.note}.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 style={{ marginBottom: 28 }}>Skills</h2>
          <ul className="plan">
            {skills.map((s) => (
              <li key={s.name}>
                <strong>{s.name}</strong>
                <span>{s.items}</span>
              </li>
            ))}
            <li>
              <strong>Languages</strong>
              <span>English (professional), Urdu (native)</span>
            </li>
          </ul>
        </div>
      </section>
      <Closing />
    </>
  );
}
