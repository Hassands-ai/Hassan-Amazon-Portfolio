"use client";

import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";

/** A name badge with Hassan's local time, so clients abroad can see when he is reachable. */
export default function Badge() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Karachi", hour: "numeric", minute: "2-digit" }));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 15000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);

  return (
    <div className="badge-wrap"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5));
        e.currentTarget.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5));
      }}
    >
      <div className="strap" aria-hidden="true" />
      <div className="badge">
        <div className="badge-top"><span className="mono">HI</span><span>Open to work</span></div>
        <p className="badge-name">Hassan Iqbal</p>
        <p>Amazon private label and PPC specialist</p>
        <dl>
          <div><dt>Now</dt><dd>Team Lead, Operations and PPC at Treszon</dd></div>
          <div><dt>Managing</dt><dd>15+ accounts in 5 markets</dd></div>
          <div><dt>Education</dt><dd>MS Data Science, BS Mathematics</dd></div>
          <div><dt>Certified</dt><dd>Helium 10</dd></div>
          <div><dt>Languages</dt><dd>English, Urdu</dd></div>
        </dl>
        <p className="badge-time"><MapPin size={18} /> Lahore{time && <b className="num">{time}</b>}</p>
        <p className="sign" aria-hidden="true">Hassan Iqbal</p>
      </div>
    </div>
  );
}
