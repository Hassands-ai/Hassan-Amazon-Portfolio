"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Scroll reveals, card spotlight, timeline fill and the progress bar for every page. */
export default function Effects() {
  const path = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.dataset.in = "";
          io.unobserve(el);
          setTimeout(() => (el.dataset.done = ""), 1600);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );
    const watch = () =>
      document
        .querySelectorAll("[data-r]:not([data-in]), .chart:not([data-in])")
        .forEach((el) => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });

    const bar = document.querySelector<HTMLElement>(".progress");
    let queued = false;
    let pulled: HTMLElement | null | undefined = null;
    const paint = () => {
      queued = false;
      const h = document.documentElement;
      const max = h.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      // The page light takes the color of the section in the middle of the screen.
      let level = "";
      document.querySelectorAll<HTMLElement>("[data-level]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4) level = getComputedStyle(el).getPropertyValue("--glow-to");
      });
      document.body.style.setProperty("--glow", level || "#2f6bff");
      document.querySelectorAll<HTMLElement>(".lit").forEach((el) => {
        const r = el.getBoundingClientRect();
        const done = (innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.28);
        el.querySelectorAll("span").forEach((w, i, all) => w.toggleAttribute("data-on", i / all.length < done));
      });
      document.querySelectorAll<HTMLElement>(".stack").forEach((st) => {
        const li = [...st.children] as HTMLElement[];
        li.forEach((el, i) => {
          const next = li[i + 1];
          if (!next) return;
          const a = el.getBoundingClientRect();
          const cover = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - a.top) / a.height));
          el.style.setProperty("--under", cover.toFixed(3));
        });
      });
      document.querySelectorAll<HTMLElement>(".time").forEach((t) => {
        const r = t.getBoundingClientRect();
        const fill = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
        t.style.setProperty("--fill", String(fill));
      });
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(paint);
      }
    };
    const onMove = (e: PointerEvent) => {
      const btn = e.pointerType === "mouse" ? (e.target as Element).closest?.<HTMLElement>(".btn") : null;
      if (pulled && pulled !== btn) {
        pulled.style.removeProperty("--tx");
        pulled.style.removeProperty("--ty");
      }
      pulled = btn;
      if (btn) {
        const b = btn.getBoundingClientRect();
        btn.style.setProperty("--tx", `${(e.clientX - b.left - b.width / 2) * 0.12}px`);
        btn.style.setProperty("--ty", `${(e.clientY - b.top - b.height / 2) * 0.22}px`);
      }
      const card = (e.target as Element).closest?.<HTMLElement>(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
      card.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
      card.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 7}deg`);
    };
    paint();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("pointermove", onMove);
    };
  }, [path]);

  return <div className="progress" aria-hidden="true" />;
}
