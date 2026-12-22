"use client";

import { useEffect, useRef } from "react";

/** Counts up to a value such as "$483,075" or "16.92%" the first time it is seen. */
export default function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\D*)([\d,.]+)(.*)$/);
    if (!el || !m || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, digits, post] = m;
    const target = Number(digits.replace(/,/g, ""));
    const places = digits.split(".")[1]?.length ?? 0;
    let frame = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1500);
        const n = target * (1 - Math.pow(1 - t, 4));
        el.textContent =
          t === 1
            ? value
            : pre +
              n.toLocaleString("en-US", { minimumFractionDigits: places, maximumFractionDigits: places }) +
              post;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className="num">
      {value}
    </span>
  );
}
