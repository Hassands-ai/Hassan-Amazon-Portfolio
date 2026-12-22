"use client";

import { ArrowRight, BadgeCheck, Check, ShoppingBag, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Aura, order } from "./ui";

const words = ["Amazon", "Walmart", "eBay", "TikTok Shop", "Temu"];

export default function Hero() {
  const [on, setOn] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setOn((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="hero"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        box.current?.style.setProperty("--mx", String((e.clientX / innerWidth - 0.5) * 2));
        box.current?.style.setProperty("--my", String((e.clientY / innerHeight - 0.5) * 2));
      }}
    >
      <Aura />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="pill rise">
            <span className="dot" /> Available for clients worldwide
          </p>
          <h1>
            <span className="ln rise" style={order(1)}>
              Turning{" "}
              <span className="swap">
                {words.map((w, i) => (
                  <span
                    key={w}
                    className={i === on ? "grad on" : i === (on + words.length - 1) % words.length ? "grad off" : "grad"}
                    aria-hidden={i !== 0}
                  >
                    {w}
                  </span>
                ))}
              </span>
            </span>
            <span className="ln rise" style={order(2)}>operations into</span>
            <span className="ln rise" style={order(3)}>measurable growth.</span>
          </h1>
          <p className="lead rise" style={order(4)}>
            I’m Hassan Iqbal, an Amazon PPC and marketplace specialist. I run ads, listings and
            inventory as one plan, and use data to decide what happens next.
          </p>
          <div className="acts rise" style={order(5)}>
            <Link href="/case-studies" className="btn btn-main">
              View case studies <ArrowRight className="go" size={19} />
            </Link>
            <Link href="/contact" className="btn btn-soft">
              Let’s work together
            </Link>
          </div>
          <ul className="mini rise" style={order(6)}>
            {["5 years’ experience", "MS Data Science", "Helium 10 certified"].map((t) => (
              <li key={t}>
                <Check size={18} strokeWidth={3} /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="portrait" ref={box}>
          <div className="stage">
            <div className="ring" />
            <div className="disc">
              <svg viewBox="0 0 500 220" fill="none" aria-hidden="true">
                <path d="M0 200 70 178 140 184 220 126 300 138 380 62 500 14V220H0Z" fill="#fff" opacity=".13" />
                <path d="M0 200 70 178 140 184 220 126 300 138 380 62 500 14" stroke="#fff" strokeWidth="5" strokeLinejoin="round" opacity=".7" />
              </svg>
            </div>
            <Image
              className="me"
              src="/hassan-cutout.webp"
              width={963}
              height={1086}
              alt="Hassan Iqbal, Amazon PPC and marketplace specialist, in a navy suit"
              sizes="(max-width: 940px) 460px, 540px"
              priority
            />
          </div>
          <div className="chip a">
            <span className="ico sm"><TrendingUp size={21} /></span>
            <div><b>$483K</b><span>ad sales, 2026</span></div>
          </div>
          <div className="chip b">
            <span className="ico sm or"><ShoppingBag size={21} /></span>
            <div><b>6,965</b><span>purchases</span></div>
          </div>
          <div className="chip c">
            <span className="ico sm gr"><BadgeCheck size={21} /></span>
            <div><b>16.92% ACoS</b><span>on $81.7K ad spend</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
