"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { HERO_SLIDES } from "@/data/hero-slides";

interface HeroShowcaseProps {
  children: ReactNode;
  footer: ReactNode;
}

const AUTOPLAY_INTERVAL_MS = 6000;

export function HeroShowcase({ children, footer }: HeroShowcaseProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [hiddenPaused, setHiddenPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const totalSlides = HERO_SLIDES.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReducedMotion = () => setPrefersReducedMotion(mq.matches);
    syncReducedMotion();
    mq.addEventListener("change", syncReducedMotion);

    const handleVisibility = () => {
      setHiddenPaused(document.visibilityState === "hidden");
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      mq.removeEventListener("change", syncReducedMotion);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const isAutoplayActive =
    !prefersReducedMotion &&
    !userPaused &&
    !hoverPaused &&
    !focusPaused &&
    !hiddenPaused;

  useEffect(() => {
    if (!isAutoplayActive) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isAutoplayActive, totalSlides]);

  const goToSlide = useCallback(
    (index: number) => {
      setActiveSlide(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides],
  );

  const handlePrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const handleNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handleControlsKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const prevIndex = (activeSlide - 1 + totalSlides) % totalSlides;
  const nextIndex = (activeSlide + 1) % totalSlides;

  // Render Slide 0 (SSR priority) plus active and immediate adjacent slides
  // so the page does not eagerly download all 15 full-resolution images.
  const loadedIndices = new Set<number>([0, prevIndex, activeSlide, nextIndex]);
  const current = HERO_SLIDES[activeSlide] ?? HERO_SLIDES[0];
  const isEffectivelyPaused = prefersReducedMotion || userPaused;

  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      <div className="hero-slides" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeSlide;
          if (!loadedIndices.has(index)) {
            return null;
          }
          return (
            <div
              key={slide.id}
              className={isActive ? "hero-slide active" : "hero-slide"}
            >
              <Image
                className="hero-image hero-image-centered"
                style={
                  slide.objectPosition
                    ? { objectPosition: slide.objectPosition }
                    : undefined
                }
                src={slide.src}
                alt={isActive ? slide.alt : ""}
                fill
                priority={index === 0}
                sizes="100vw"
              />
            </div>
          );
        })}
      </div>
      <div className="hero-shade" />
      <div className="wrap hero-content">
        {children}

        <div
          className="hero-slider-bar"
          role="region"
          aria-label="Hero sport slideshow controls"
          onFocus={() => setFocusPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFocusPaused(false);
            }
          }}
          onKeyDown={handleControlsKeyDown}
        >
          <div className="hero-slide-meta" aria-live="polite" aria-atomic="true">
            <span className="hero-slide-kicker">
              FEATURED SPORT · {current.indexLabel} /{" "}
              {String(totalSlides).padStart(2, "0")}
            </span>
            <strong className="hero-slide-name">{current.sportName}</strong>
          </div>

          <div className="hero-slide-controls">
            <div className="hero-slide-buttons">
              <button
                type="button"
                className="hero-ctrl-btn"
                aria-label="Previous sport slide"
                onClick={handlePrev}
              >
                Previous
              </button>
              <button
                type="button"
                className="hero-ctrl-btn"
                aria-pressed={isEffectivelyPaused}
                disabled={prefersReducedMotion}
                aria-label={
                  prefersReducedMotion
                    ? "Autoplay disabled for reduced motion"
                    : userPaused
                      ? "Play slideshow"
                      : "Pause slideshow"
                }
                onClick={() => setUserPaused((p) => !p)}
              >
                {prefersReducedMotion
                  ? "Paused (Reduced motion)"
                  : userPaused
                    ? "Play"
                    : "Pause"}
              </button>
              <button
                type="button"
                className="hero-ctrl-btn"
                aria-label="Next sport slide"
                onClick={handleNext}
              >
                Next
              </button>
            </div>

            <div
              className="hero-spotlight-dots"
              role="group"
              aria-label="Choose a hero sport slide"
            >
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  title={slide.sportName}
                  aria-label={`Slide ${index + 1} of ${totalSlides}: ${slide.sportName}`}
                  aria-current={index === activeSlide ? "true" : undefined}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>

        {footer}
      </div>
      <div className="hero-side" aria-hidden="true">
        THE BEACH IS JUST THE BEGINNING
      </div>
    </section>
  );
}
