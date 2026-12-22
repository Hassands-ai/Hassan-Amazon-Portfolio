import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="wrap">
        <h1>This page does not exist</h1>
        <p className="lead">The link may be old. The case studies are a good place to continue.</p>
        <div className="actions" style={{ marginTop: 28 }}>
          <Link className="btn btn-light" href="/case-studies">
            See case studies
          </Link>
        </div>
      </div>
    </section>
  );
}
