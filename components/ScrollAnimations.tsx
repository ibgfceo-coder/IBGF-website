"use client";

import { useEffect, useState } from "react";

const REVEAL_SELECTORS = [
  ".shore-strip > .wrap",
  "#federation > div",
  "#about-beach-games .section-heading",
  "#about-beach-games .about-sport-card",
  "#about-beach-games .about-games-foot",
  "#complete-sports-list",
  "#sports .section-heading",
  "#sports .filter-row",
  "#sports .sport-card",
  "#sports .sports-foot",
  "#games .host-content > div:first-child",
  "#games .host-panel",
  "#games .host-panel > div",
  ".games-note",
  "#beach-festival .section-heading",
  "#beach-festival .festival-notice",
  "#beach-festival .festival-card",
  "#beach-festival .festival-foot",
  "#business .section-heading",
  "#business .business-layout",
  "#business .business-note",
  "#structure .section-heading",
  "#structure .structure-grid article",
  ".feature-story .story-image",
  ".feature-story .story-copy",
  ".faq > div:first-child",
  ".faq-list details",
  "#connect .connect-grid > div:first-child",
  "#connect form#enquiry",
  "footer .footer-top > *",
].join(",");

export function ScrollAnimations() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      return;
    }

    const root = document.documentElement;
    root.classList.add("has-scroll-anim");

    // Track per effect instance so React Strict Mode remounts always re-attach observers.
    const registeredInEffect = new WeakSet<HTMLElement>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -16px 0px",
      },
    );

    const revealIfInOrAboveViewport = () => {
      const thresholdY = window.innerHeight * 0.98;
      document
        .querySelectorAll<HTMLElement>(
          "[data-reveal-init]:not([data-revealed])",
        )
        .forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < thresholdY) {
            el.setAttribute("data-revealed", "true");
            observer.unobserve(el);
          }
        });
    };

    const registerTargets = (container: ParentNode = document) => {
      const elements =
        container.querySelectorAll<HTMLElement>(REVEAL_SELECTORS);
      elements.forEach((el, idx) => {
        if (registeredInEffect.has(el)) return;
        registeredInEffect.add(el);

        el.setAttribute("data-reveal-init", "true");

        if (el.getAttribute("data-revealed") === "true") {
          return;
        }

        const isCardOrItem =
          el.classList.contains("sport-card") ||
          el.tagName === "ARTICLE" ||
          el.tagName === "DETAILS" ||
          el.parentElement?.classList.contains("host-panel") ||
          el.parentElement?.classList.contains("footer-top");
        if (isCardOrItem && el.parentElement) {
          const siblingIndex = Array.from(el.parentElement.children).indexOf(
            el,
          );
          const delayMs = Math.min(Math.max(siblingIndex, 0) % 3, 2) * 80;
          el.style.setProperty("--reveal-delay", `${delayMs}ms`);
        } else {
          el.style.setProperty("--reveal-delay", `${(idx % 2) * 50}ms`);
        }

        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98) {
          requestAnimationFrame(() => {
            el.setAttribute("data-revealed", "true");
          });
        } else {
          observer.observe(el);
        }
      });
    };

    registerTargets();

    const sportGrid = document.getElementById("sport-grid");
    const festivalGrid = document.getElementById("festival-grid");
    const gridObserver =
      sportGrid || festivalGrid
        ? new MutationObserver(() => {
            registerTargets(document);
          })
        : null;

    if (sportGrid && gridObserver) {
      gridObserver.observe(sportGrid, { childList: true });
    }
    if (festivalGrid && gridObserver) {
      gridObserver.observe(festivalGrid, { childList: true });
    }

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const next =
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0;
      setScrollProgress(next);
      revealIfInOrAboveViewport();
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      gridObserver?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      root.classList.remove("has-scroll-anim");
    };
  }, []);

  return (
    <div
      className="scroll-progress"
      aria-hidden="true"
      style={{ transform: `scaleX(${scrollProgress})` }}
    />
  );
}
