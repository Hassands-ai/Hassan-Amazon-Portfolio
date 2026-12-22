import Link from "next/link";
import { PageHero } from "@/components/ui";

export default function NotFound() {
  return (
    <PageHero title="This page does not exist" text="The link may be old. The case studies are a good place to continue.">
      <Link className="btn btn-main" href="/case-studies">See case studies</Link>
    </PageHero>
  );
}
