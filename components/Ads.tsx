import Image from "next/image";
import { photo } from "@/data/photos";

const ads: { art: string; dark?: boolean; line: string; sub: string; cta: string }[] = [
  { art: "oud", line: "Your home, one spark from calm", sub: "Electric incense burner", cta: "Shop now" },
  { art: "board", dark: true, line: "Chop, rinse, done", sub: "Titanium cutting board", cta: "See sizes" },
  { art: "glitter", line: "Made to catch the light", sub: "Glitter fabric by the yard", cta: "Pick a color" },
  { art: "serum", dark: true, line: "Two drops. Good morning.", sub: "Daily face serum", cta: "Try it" },
  { art: "backpack", dark: true, line: "Packs small. Carries plenty.", sub: "Everyday backpack", cta: "Shop now" },
  { art: "mugs", dark: true, line: "Hot at 7. Still hot at noon.", sub: "Insulated travel mug", cta: "Choose yours" },
  { art: "lamp", line: "Late nights, kinder light", sub: "Adjustable desk lamp", cta: "See it on" },
  { art: "jars", dark: true, line: "See it. Grab it. Seal it.", sub: "Glass pantry jars", cta: "Shop the set" },
  { art: "book", dark: true, line: "Quiet time, found", sub: "Ocean word search book", cta: "Look inside" },
  { art: "phone", line: "Drop it. Shrug. Carry on.", sub: "Shockproof phone case", cta: "Find your model" },
];

export type Ad = (typeof ads)[number];

export function AdCard({ ad }: { ad: Ad }) {
  return (
    <div className={ad.dark ? "ad ink" : "ad"}>
      <Image className="ad-pic" src={photo(ad.art)} width={1120} height={840} alt="" sizes="430px" />
      <span className="ad-tag">Sponsored</span>
      <p className="ad-line">{ad.line}</p>
      <div className="ad-foot">
        <span>{ad.sub}</span>
        <b>{ad.cta}</b>
      </div>
    </div>
  );
}

/** Three overlapping creatives used where a page needs a visual. */
export function AdFan({ from = 0 }: { from?: number }) {
  return (
    <div className="fan" aria-hidden="true">
      {[0, 1, 2].map((n) => (
        <div key={n}><AdCard ad={ads[(from + n) % ads.length]} /></div>
      ))}
    </div>
  );
}

export function AdWall() {
  const rows = [ads.slice(0, 5), ads.slice(5)];
  return (
    <div className="wall" aria-hidden="true">
      {rows.map((row, r) => (
        <div className={r ? "wall-row back" : "wall-row"} key={r}>
          {[...row, ...row, ...row, ...row].map((ad, i) => <AdCard key={i} ad={ad} />)}
        </div>
      ))}
    </div>
  );
}
