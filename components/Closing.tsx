import Link from "next/link";
import { site } from "@/data/site";

export default function Closing({
  title = "Send me a product link",
  text = "Tell me what you sell and where. I will reply with the first things I would check on the listing and the ads.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="closing">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="actions">
          <a className="btn btn-light" href={`https://wa.me/${site.whatsapp}`}>
            Message on WhatsApp
          </a>
          <Link className="btn btn-line" href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
