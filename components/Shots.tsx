"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { CaseStudy } from "@/data/cases";

export default function Shots({ images, trio, wall }: { images: CaseStudy["images"]; trio?: boolean; wall?: boolean }) {
  const box = useRef<HTMLDialogElement>(null);
  const [now, setNow] = useState(images[0]);
  return (
    <div className={trio ? "shots trio" : wall ? "shots wall" : "shots"}>
      {images.map((img) => (
        <figure key={img.src} data-r="zoom">
          <button aria-label={`Enlarge: ${img.caption}`} onClick={() => { setNow(img); box.current?.showModal(); }}>
            <Image src={img.src} width={img.w} height={img.h} alt={img.alt} sizes={wall ? "(max-width: 820px) 94vw, 640px" : "(max-width: 1248px) 94vw, 1200px"} />
            <span className="zoom"><Maximize2 size={16} /> Enlarge</span>
          </button>
          <figcaption><b>{img.caption}</b>{img.detail && <span>{img.detail}</span>}</figcaption>
        </figure>
      ))}
      <dialog ref={box} className="light" aria-label={now.caption} onClick={(e) => { if (!(e.target instanceof HTMLImageElement)) box.current?.close(); }}>
        <div className="scroll">
          <Image src={now.src} width={now.w} height={now.h} alt={now.alt} unoptimized />
        </div>
        <button><X size={19} /> Close</button>
      </dialog>
    </div>
  );
}
