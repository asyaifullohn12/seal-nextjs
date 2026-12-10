"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Pause, Play } from "lucide-react";
import HeroParticles from "./hero-particles";

const headingStart = "Belajar di SEAL";
const headingEndings = ["lewat Proyek", "bersama Mentor", "dalam Tim"];

export default function HomeHero() {
  const hero = useRef<HTMLElement>(null);
  const headingSlot = useRef<HTMLSpanElement>(null);
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [firstEnding, setFirstEnding] = useState(0);

  useEffect(() => {
    const section = hero.current;
    if (!section || typeof IntersectionObserver !== "function") return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const syncPreference = () => setMotionEnabled(motion.matches);
    syncPreference();
    motion.addEventListener("change", syncPreference);

    let onScreen = false;
    const syncVisibility = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncVisibility();
    });
    observer.observe(section);
    document.addEventListener("visibilitychange", syncVisibility);

    return () => {
      motion.removeEventListener("change", syncPreference);
      document.removeEventListener("visibilitychange", syncVisibility);
      observer.disconnect();
    };
  }, []);

  function moveLight(event: PointerEvent<HTMLElement>) {
    if (!motionEnabled || !visible || paused || event.pointerType !== "mouse")
      return;

    const section = event.currentTarget;
    const bounds = section.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    section.style.setProperty("--hero-light-x", `${x * 24}px`);
    section.style.setProperty("--hero-light-y", `${y * 16}px`);
  }

  function resetLight(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.removeProperty("--hero-light-x");
    event.currentTarget.style.removeProperty("--hero-light-y");
  }

  function toggleMotion() {
    if (!paused && headingSlot.current) {
      const slot = headingSlot.current;
      const top = slot.getBoundingClientRect().top;
      let closestIndex = 0;
      let closestDistance = Infinity;

      // Land on a full line even when the visitor pauses during a swipe.
      Array.from(slot.children).forEach((word, index) => {
        const distance = Math.abs(word.getBoundingClientRect().top - top);
        if (distance < closestDistance) {
          closestIndex = index;
          closestDistance = distance;
        }
      });

      setFirstEnding((firstEnding + closestIndex) % headingEndings.length);
    }
    setPaused(!paused);
  }

  const endings = headingEndings
    .slice(firstEnding)
    .concat(headingEndings.slice(0, firstEnding));
  const motionLabel = paused ? "Lanjutkan animasi" : "Jeda animasi";

  return (
    <section
      ref={hero}
      className="home-hero"
      aria-labelledby="hero-heading"
      data-motion-paused={paused}
      data-rotate={motionEnabled && !paused}
      data-running={visible && !paused}
      onPointerMove={moveLight}
      onPointerLeave={resetLight}
    >
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1
            id="hero-heading"
            aria-label={`${headingStart} ${headingEndings[0]}`}
          >
            <span className="hero-heading-start">{headingStart}</span>
            <span
              className="hero-heading-slot"
              aria-hidden="true"
              ref={headingSlot}
            >
              {endings.map((ending) => (
                <span className="hero-heading-word" key={ending}>
                  {ending}
                </span>
              ))}
            </span>
          </h1>
          <p className="hero-description">
            Magang dan pelatihan teknologi serta bisnis digital untuk mahasiswa
            dan lulusan baru di KEK Singhasari, Malang.
          </p>
          <div className="hero-actions">
            <Link className="btn primary" href="/magang#peluang">
              Lihat peluang magang
            </Link>
            <Link className="btn hero-secondary" href="/tentang">
              Kenali SEAL
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-art" aria-hidden="true">
            <img
              className="hero-art-image"
              src="/media/seal-brain.webp"
              alt=""
              width={960}
              height={960}
              fetchPriority="high"
            />
            <HeroParticles paused={paused} />
          </div>
          {motionEnabled && (
            <button
              className="hero-motion-toggle"
              type="button"
              aria-label={motionLabel}
              title={motionLabel}
              onClick={toggleMotion}
            >
              {paused ? (
                <Play size={17} aria-hidden />
              ) : (
                <Pause size={17} aria-hidden />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
