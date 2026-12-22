"use client";

import { type FormEvent } from "react";
import { site } from "@/data/site";

export default function ContactForm() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const link = String(data.get("link") || "").trim();
    const text = [
      `Hi Hassan, I am ${data.get("name")}.`,
      `Marketplace: ${data.get("channel")}`,
      link && `Product or store: ${link}`,
      `What I need: ${data.get("need")}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.location.href =
      button?.value === "email"
        ? `mailto:${site.email}?subject=${encodeURIComponent("Marketplace project")}&body=${encodeURIComponent(text)}`
        : `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Your name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Main marketplace
        <select name="channel" defaultValue="Amazon">
          {["Amazon", "Walmart", "eBay", "Noon", "Shopify", "TikTok Shop", "Temu", "More than one"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>
        Product or store link (optional)
        <input name="link" inputMode="url" />
      </label>
      <label>
        What do you need help with?
        <textarea name="need" required />
      </label>
      <div className="actions">
        <button className="btn btn-main" value="whatsapp">
          Open in WhatsApp
        </button>
        <button className="btn btn-line" value="email">
          Open in email
        </button>
      </div>
      <p className="muted">Your message opens ready to send. Nothing is stored on this site.</p>
    </form>
  );
}
