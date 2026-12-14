"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { HERO_SLIDES } from "@/data/sports";

interface HeroShowcaseProps {
  children: ReactNode;
  footer: ReactNode;
}

export function HeroShowcase({ children, footer }: HeroShowcaseProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotion.matches || paused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-slides" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={
              index === activeSlide ? "hero-slide active" : "hero-slide"
            }
          >
            <Image
              className={
                index === 0 ? "hero-image" : "hero-image hero-image-centered"
              }
              src={slide.src}
              alt={index === activeSlide ? slide.alt : ""}
              fill
              preload={index === 0}
              sizes="100vw"
            />
          </div>
        ))}
      </div>
      <div className="hero-shade" />
      <div className="wrap hero-content">
        {children}
        <div className="hero-spotlight" aria-live="polite">
          <span>IN FOCUS:</span>
          <strong>{current.discipline}</strong>
          <div
            className="hero-spotlight-dots"
            role="group"
            aria-label="Hero background showcase"
          >
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show ${slide.discipline}`}
                aria-current={index === activeSlide ? "true" : undefined}
                onClick={() => {
                  setActiveSlide(index);
                  setPaused(true);
                }}
              />
            ))}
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
