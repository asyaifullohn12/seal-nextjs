"use client";

import { useEffect, useRef, useState } from "react";
import { formatAchievement, sealAchievements } from "../lib/seal-achievements";
const duration = 720;
const startFraction = 0.75;

export default function ImpactStats({ animate = true }: { animate?: boolean }) {
  const grid = useRef<HTMLDListElement>(null);
  const [fraction, setFraction] = useState(1);

  useEffect(() => {
    if (!animate) return;
    const element = grid.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !element ||
      reducedMotion.matches ||
      !("IntersectionObserver" in window)
    )
      return;

    let frame = 0;
    let started = false;
    let startTime: number | undefined;

    function tick(time: number) {
      startTime ??= time;
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setFraction(startFraction + (1 - startFraction) * eased);
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          started ||
          reducedMotion.matches ||
          !entries.some(
            (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.35,
          )
        )
          return;
        started = true;
        observer.disconnect();
        setFraction(startFraction);
        frame = window.requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    function respectMotionPreference() {
      if (!reducedMotion.matches) return;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      setFraction(1);
    }

    observer.observe(element);
    reducedMotion.addEventListener("change", respectMotionPreference);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      reducedMotion.removeEventListener("change", respectMotionPreference);
    };
  }, [animate]);

  return (
    <dl className="impact-grid" ref={grid}>
      {sealAchievements.map(({ total, label }) => {
        const formattedTotal = formatAchievement(total);
        return (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <span className="impact-readable">
                {formattedTotal} atau lebih
              </span>
              <span
                className="impact-number"
                data-total={`${formattedTotal}+`}
                aria-hidden
              >
                <span>
                  {formatAchievement(Math.round(total * fraction))}
                  <span className="impact-plus">+</span>
                </span>
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
