"use client";

import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site, wa } from "@/data/site";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  function toggleTheme(e: React.MouseEvent) {
    const el = document.documentElement;
    const next = el.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      el.dataset.theme = next;
    };
    const r = e.currentTarget.getBoundingClientRect();
    el.style.setProperty("--vx", `${r.left + r.width / 2}px`);
    el.style.setProperty("--vy", `${r.top + r.height / 2}px`);
    if (document.startViewTransition) document.startViewTransition(apply);
    else apply();
    try {
      localStorage.setItem("portfolio-theme-v4", next);
    } catch {}
  }

  // Keep other open tabs of the site on the same theme.
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === "portfolio-theme-v4" && e.newValue) document.documentElement.dataset.theme = e.newValue;
    };
    addEventListener("storage", sync);
    return () => removeEventListener("storage", sync);
  }, []);

  return (
    <header className="nav-shell">
      <div className="nav">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="mono">HI</span>
          {site.name}
        </Link>
        <nav id="links" className={open ? "links open" : "links"} aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={(n.href === "/" ? path === "/" : path.startsWith(n.href)) ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="nav-end">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Switch between light and dark theme">
            <Moon className="moon" size={19} />
            <Sun className="sun" size={19} />
          </button>
          <a href={wa()} className="btn btn-main sm">
            Message me <ArrowRight className="go" size={17} />
          </a>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="links"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
