"use client";

import { useEffect, useRef, useState } from "react";
import type Snow from "jparticles/lib/snow";
import type { Options as SnowOptions } from "jparticles/lib/types/snow";

type SnowRuntimeOptions = Omit<Partial<SnowOptions>, "color"> & {
  color?: string | string[];
};

const SNOW_COLORS = ["#ffffff", "#ffffff", "#e5f3f7", "#cce4ec"];

export function SnowEffect() {
  const [enabled, setEnabled] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!enabled || !container) {
      return;
    }

    let cancelled = false;
    let instance: Snow | null = null;

    const handleVisibilityChange = () => {
      if (!instance) return;
      if (document.hidden) {
        instance.pause();
      } else {
        instance.open();
      }
    };

    const startSnow = async () => {
      const jparticles = await import("jparticles");
      if (cancelled || !containerRef.current) return;

      const SnowCtor = jparticles.Snow ?? jparticles.default?.Snow;
      if (!SnowCtor) return;

      const isCompactViewport = window.innerWidth < 640;
      const options: SnowRuntimeOptions = {
        num: isCompactViewport ? 2 : 4,
        color: SNOW_COLORS,
        maxR: isCompactViewport ? 4.5 : 5.5,
        minR: 1,
        maxSpeed: 0.55,
        minSpeed: 0.12,
        swing: true,
        swingInterval: 2000,
        swingProbability: 0.06,
        opacity: 0.88,
        resize: true,
      };

      instance = new SnowCtor(
        containerRef.current,
        options as Partial<SnowOptions>,
      );

      if (document.hidden) {
        instance.pause();
      }

      document.addEventListener("visibilitychange", handleVisibilityChange);
    };

    void startSnow();

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (instance) {
        instance.pause();
        instance = null;
      }
      container.innerHTML = "";
    };
  }, [enabled]);

  return (
    <>
      {enabled ? (
        <div ref={containerRef} className="snow-overlay" aria-hidden="true" />
      ) : null}
      <button
        type="button"
        className="snow-toggle"
        aria-pressed={enabled}
        aria-label={
          enabled
            ? "Turn off New Year snow effect"
            : "Turn on New Year snow effect"
        }
        onClick={() => setEnabled((prev) => !prev)}
      >
        <svg
          className="snow-toggle-icon"
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2v20" />
          <path d="M2 12h20" />
          <path d="m4.93 4.93 14.14 14.14" />
          <path d="m19.07 4.93-14.14 14.14" />
          <path d="m9 4 3 3 3-3" />
          <path d="m9 20 3-3 3 3" />
          <path d="m4 9 3 3-3 3" />
          <path d="m20 9-3 3 3 3" />
        </svg>
        <span>{enabled ? "Snow on" : "Snow off"}</span>
      </button>
    </>
  );
}
