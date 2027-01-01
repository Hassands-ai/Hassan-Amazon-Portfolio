"use client";

import { useEffect, useState } from "react";

const places = [["USA", "New York", "America/New_York"], ["United Kingdom", "London", "Europe/London"], ["Europe", "Berlin", "Europe/Berlin"], ["Saudi Arabia", "Riyadh", "Asia/Riyadh"], ["UAE", "Dubai", "Asia/Dubai"]];

/** Local time in each market. Times appear after load, because they depend on the visitor's clock. */
export default function Clocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 15000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);
  return (
    <div className="side clocks">
      <h2>Right now in my markets</h2>
      <ul>
        {places.map(([name, city, timeZone]) => (
          <li key={name}><b>{name}</b><span>{city}</span><time className="num">{now ? now.toLocaleTimeString("en-US", { timeZone, hour: "numeric", minute: "2-digit" }) : "–:––"}</time></li>
        ))}
      </ul>
    </div>
  );
}
