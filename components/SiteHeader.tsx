"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AudioToggle } from "@/components/AudioToggle";
import { NAV_LINKS } from "@/data/content";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const closeMenu = useCallback((restoreToggleFocus = false) => {
    setMenuOpen(false);
    document.body.classList.remove("menu-open");
    navRef.current?.style.removeProperty("--mobile-nav-top");
    if (restoreToggleFocus) {
      toggleRef.current?.focus();
    }
  }, []);

  const syncMobileDrawerOffset = useCallback(() => {
    const headerEl = headerRef.current;
    const navEl = navRef.current;
    if (!headerEl || !navEl) return;
    const bottom = Math.round(headerEl.getBoundingClientRect().bottom);
    navEl.style.setProperty("--mobile-nav-top", `${Math.max(0, bottom)}px`);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.classList.remove("menu-open");
      navRef.current?.style.removeProperty("--mobile-nav-top");
      return;
    }

    document.body.classList.add("menu-open");
    syncMobileDrawerOffset();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu(true);
        return;
      }

      if (e.key === "Tab" && navRef.current && toggleRef.current) {
        const navLinks = Array.from(navRef.current.querySelectorAll("a"));
        const focusable: HTMLElement[] = [toggleRef.current, ...navLinks];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    const handleViewportUpdate = () => {
      syncMobileDrawerOffset();
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleViewportUpdate);
    window.addEventListener("scroll", handleViewportUpdate, { passive: true });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleViewportUpdate);
      window.removeEventListener("scroll", handleViewportUpdate);
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen, closeMenu, syncMobileDrawerOffset]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1241px)");
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        closeMenu(false);
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [closeMenu]);

  return (
    <header ref={headerRef}>
      <div className="wrap nav">
        <Link className="brand" href="/" aria-label="IBGF home">
          <Image
            src="/images/ibgf-logo.webp"
            alt="International Beach Games Federation logo"
            width={110}
            height={97}
          />
          <span>
            IBGF
            <small>
              INTERNATIONAL BEACH
              <br />
              GAMES FEDERATION
            </small>
          </span>
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="navigation"
          onClick={() => {
            setMenuOpen((prev) => {
              const next = !prev;
              if (!next) {
                document.body.classList.remove("menu-open");
                navRef.current?.style.removeProperty("--mobile-nav-top");
              }
              return next;
            });
          }}
        >
          Menu <span aria-hidden="true">☰</span>
        </button>
        <nav
          ref={navRef}
          id="navigation"
          aria-label="Main navigation"
          className={menuOpen ? "open" : undefined}
        >
          {NAV_LINKS.map((link) => {
            const isCurrent =
              link.href === "/beach-festival" && pathname === "/beach-festival";
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isCurrent ? "page" : undefined}
                className={isCurrent ? "nav-active" : undefined}
                onClick={() => closeMenu(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <AudioToggle />
          <Link
            href="/#connect"
            className="button small"
            onClick={() => closeMenu(false)}
          >
            Join the movement
          </Link>
        </nav>
      </div>
    </header>
  );
}
