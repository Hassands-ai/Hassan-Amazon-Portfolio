import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Shots from "./Shots";
import { Head } from "./ui";

const images = [
  { src: "/work/rating-us.webp", w: 840, h: 444, alt: "USA seller feedback: 4.8 out of 5 from 954 ratings, 86% five star", caption: "USA account: 4.8 out of 5", detail: "954 buyer ratings, 95% of them four or five stars." },
  { src: "/work/rating-uk.webp", w: 840, h: 444, alt: "UK seller feedback: 4.7 out of 5 from 2,793 ratings, 84% five star", caption: "UK account: 4.7 out of 5", detail: "2,793 buyer ratings, 93% of them four or five stars." },
  { src: "/work/account-health.webp", w: 1840, h: 920, alt: "Amazon Account Health page: 0.26% order defect rate, rating 536, no policy issues, 0% late dispatch, 99.9% valid tracking", caption: "Account health: every Amazon target met", detail: "0.26% order defect rate over 3,822 orders, no late dispatches and no open policy issues." },
];

/** Buyer ratings and account health, from accounts Hassan manages. */
export default function Trust({ alt }: { alt?: boolean }) {
  return (
    <section className={alt ? "sec alt lv-operations" : "sec lv-operations"} data-level="operations">
      <div className="wrap">
        <div className="head-row">
          <Head title="Buyers rate it. Amazon checks it." text="Lifetime seller ratings and account health from accounts I manage. Select any screen to enlarge it." />
          <Link href="/case-studies/account-health" className="btn btn-soft">How I protect an account <ArrowRight className="go" size={19} /></Link>
        </div>
        <Shots images={images} trio />
      </div>
    </section>
  );
}
