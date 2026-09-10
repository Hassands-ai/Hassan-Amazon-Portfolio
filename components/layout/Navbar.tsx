"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileText,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Results", href: "/results" },
  { name: "Process", href: "/process" },
  { name: "Skills", href: "/skills" },
  { name: "Experience", href: "/experience" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [mounted, setMounted] = useState(false);

  /* ============================================================
     THEME
  ============================================================ */

  useEffect(() => {
    setMounted(true);

    const savedTheme = window.localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
      setDarkMode(false);
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      setDarkMode(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextDarkMode = !darkMode;

    setDarkMode(nextDarkMode);

    const theme = nextDarkMode ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("portfolio-theme", theme);
  };

  /* ============================================================
     ACTIVE PAGE
  ============================================================ */

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  /* ============================================================
     CLOSE MOBILE NAV
  ============================================================ */

  const closeMobile = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className="site-navbar">
        <div className="site-navbar-inner">

          {/* =====================================================
              BRAND
          ===================================================== */}

          <Link
            href="/"
            className="site-brand"
            onClick={closeMobile}
          >
            <span className="site-brand-logo">
              HI
            </span>

            <span className="site-brand-info">
              <span className="site-brand-name">
                Hassan Iqbal
              </span>

              <span className="site-brand-role">
                Amazon Brand Manager
              </span>
            </span>
          </Link>

          {/* =====================================================
              DESKTOP NAVIGATION
          ===================================================== */}

          <nav
            className="site-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`site-nav-link ${
                    active ? "site-nav-link-active" : ""
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* =====================================================
              RIGHT ACTIONS
          ===================================================== */}

          <div className="site-nav-actions">

            {/* DARK / LIGHT */}

            <button
              type="button"
              onClick={toggleTheme}
              className="site-theme-button"
              aria-label={
                darkMode
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                darkMode
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {mounted && darkMode ? (
                <Sun size={15} />
              ) : (
                <Moon size={15} />
              )}
            </button>

            {/* CV */}

            <Link
              href="/cv"
              className={`site-cv-button ${
                isActive("/cv") ? "site-action-active" : ""
              }`}
            >
              <FileText size={14} />
              <span>CV</span>
            </Link>

            {/* CONTACT */}

            <Link
              href="/contact"
              className={`site-cta-button ${
                isActive("/contact")
                  ? "site-cta-button-active"
                  : ""
              }`}
            >
              <BriefcaseBusiness size={14} />

              <span>
                Let&apos;s Work Together
              </span>

              <ArrowUpRight
                size={14}
                className="site-cta-arrow"
              />
            </Link>
          </div>

          {/* =====================================================
              MOBILE BUTTON
          ===================================================== */}

          <button
            type="button"
            className="site-mobile-button"
            aria-label={
              mobileOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X size={21} />
            ) : (
              <Menu size={21} />
            )}
          </button>
        </div>

        {/* =======================================================
            MOBILE MENU
        ======================================================= */}

        {mobileOpen && (
          <div className="site-mobile-menu">
            <nav
              className="site-mobile-navigation"
              aria-label="Mobile navigation"
            >
              {navigation.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobile}
                    aria-current={
                      active ? "page" : undefined
                    }
                    className={`site-mobile-link ${
                      active
                        ? "site-mobile-link-active"
                        : ""
                    }`}
                  >
                    <span>{item.name}</span>

                    {active && (
                      <span className="site-mobile-dot" />
                    )}
                  </Link>
                );
              })}

              {/* MOBILE THEME */}

              <button
                type="button"
                onClick={toggleTheme}
                className="site-mobile-theme"
              >
                {darkMode ? (
                  <Sun size={16} />
                ) : (
                  <Moon size={16} />
                )}

                <span>
                  {darkMode
                    ? "Light Mode"
                    : "Dark Mode"}
                </span>
              </button>

              {/* MOBILE CTA */}

              <Link
                href="/contact"
                onClick={closeMobile}
                className="site-mobile-cta"
              >
                <BriefcaseBusiness size={16} />

                Let&apos;s Work Together

                <ArrowUpRight size={16} />
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Navbar spacing */}

      <div className="site-navbar-spacer" />
    </>
  );
}