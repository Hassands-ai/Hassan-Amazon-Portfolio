import Art from "./Art";

const ads = [
  { art: "burner", hue: 1, line: "Your home, one spark from calm", sub: "Electric incense burner", cta: "Shop now" },
  { art: "board", hue: 5, line: "Chop, rinse, done", sub: "Titanium cutting board", cta: "See sizes" },
  { art: "fabric", hue: 3, line: "Made to move with you", sub: "Stretch velvet by the yard", cta: "Pick a color" },
  { art: "bottle", hue: 4, line: "Two drops. Good morning.", sub: "Daily face serum", cta: "Try it" },
  { art: "backpack", hue: 6, line: "Packs small. Carries plenty.", sub: "Everyday backpack", cta: "Shop now" },
  { art: "mug", hue: 2, line: "Hot at 7. Still hot at noon.", sub: "Insulated travel mug", cta: "Choose yours" },
  { art: "lamp", hue: 1, line: "Late nights, kinder light", sub: "Adjustable desk lamp", cta: "See it on" },
  { art: "jar", hue: 5, line: "See it. Grab it. Seal it.", sub: "Glass pantry jars", cta: "Shop the set" },
  { art: "book", hue: 6, line: "Quiet time, found", sub: "Ocean word search book", cta: "Look inside" },
  { art: "phone", hue: 3, line: "Drop it. Shrug. Carry on.", sub: "Shockproof phone case", cta: "Find your model" },
];

export type Ad = (typeof ads)[number];

export function AdCard({ ad }: { ad: Ad }) {
  return (
    <div className={`ad hue-${ad.hue}`}>
      <span className="ad-tag">Sponsored</span>
      <p className="ad-line">{ad.line}</p>
      <Art name={ad.art} />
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
