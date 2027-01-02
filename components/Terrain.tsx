"use client";

import { useEffect, useRef } from "react";

/** A field of points that rises to the right and changes color with height: deep blue, steel, sand, then gold. */
const stops = [[38, 84, 158], [74, 128, 190], [206, 178, 128], [255, 190, 84]];
const palette = Array.from({ length: 32 }, (_, i) => {
  const t = (i / 31) * (stops.length - 1);
  const k = Math.min(stops.length - 2, Math.floor(t));
  const c = stops[k].map((v, n) => Math.round(v + (stops[k + 1][n] - v) * (t - k)));
  return `rgb(${c.join(",")})`;
});
const COLS = 84;
const ROWS = 30;

export default function Terrain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, frame = 0, seen = false, mx = -9, target = -9;
    const size = () => {
      const d = Math.min(1.5, devicePixelRatio || 1);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * d;
      cv.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
    };
    const draw = (ms: number) => {
      const t = ms / 1000;
      mx += (target - mx) * 0.06;
      g.clearRect(0, 0, W, H);
      for (let r = 0; r < ROWS; r++) {
        const z = 1 - r / ROWS; // 1 is far, 0 is near
        const scale = 1 / (0.62 + z * 1.5);
        const base = H * (0.34 + (1 - z) ** 1.5 * 0.72);
        g.globalAlpha = 0.34 + (1 - z) * 0.66;
        const dot = 1.3 + (1 - z) * 2.5;
        for (let c = 0; c < COLS; c++) {
          const u = c / (COLS - 1);
          const x = W / 2 + (u - 0.5) * W * 1.7 * scale;
          if (x < -6 || x > W + 6) continue;
          const sx = x / W;
          const near = Math.exp(-((sx - mx) ** 2) * 26);
          const h =
            0.5 * sx ** 1.7 +
            0.17 * Math.sin(u * 9 + t * 0.7 + z * 3) +
            0.12 * Math.sin(u * 17 - t * 0.9 + z * 7) +
            0.28 * near + 0.12;
          const y = base - h * H * 0.34 * scale;
          g.fillStyle = palette[Math.max(0, Math.min(31, Math.round(h * 33)))];
          g.fillRect(x, y, dot, dot);
        }
      }
      g.globalAlpha = 1;
    };
    let last = 0;
    const loop = (ms: number) => {
      // 30 frames a second is enough for a slow drift, and it halves the work.
      if (ms - last > 32) {
        last = ms;
        draw(ms);
      }
      if (seen) frame = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => { target = e.clientX / innerWidth; };
    const resize = () => { size(); if (still) draw(4000); };
    size();
    if (still) draw(4000);
    const io = new IntersectionObserver(([e]) => {
      const was = seen;
      seen = e.isIntersecting && !still;
      if (seen && !was) frame = requestAnimationFrame(loop);
    });
    io.observe(cv);
    addEventListener("resize", resize);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      seen = false;
      cancelAnimationFrame(frame);
      io.disconnect();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="terrain" aria-hidden="true" />;
}
