"use client";

import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

const partners = [
  ["singhasari", "KEK Singhasari"],
  ["aws", "Amazon Web Services"],
  ["kampus", "Kampus Merdeka"],
  ["maganghub", "MagangHub Kemnaker"],
  ["mcc", "Malang Creative Center"],
];

export default function HomePartners() {
  const [paused, setPaused] = useState(false);
  const motionLabel = paused
    ? "Lanjutkan animasi logo mitra"
    : "Jeda animasi logo mitra";
  const MotionIcon = paused ? Play : Pause;

  return (
    <section className="partner-strip" aria-label="Mitra kolaborasi SEAL">
      <div className="wrap partner-row">
        <Link href="/tentang#mitra" className="partner-label">
          Mitra SEAL
        </Link>
        <div className="partner-marquee" id="logo-mitra" data-paused={paused}>
          <div className="partner-track">
            {[false, true].map((duplicate) => (
              <div
                className="partner-marks"
                key={duplicate ? "repeat" : "logos"}
                aria-hidden={duplicate || undefined}
              >
                {partners.map(([key, name]) => (
                  <span key={key} className={`partner-mark ${key}`}>
                    <img
                      src={`/media/${key}.png`}
                      alt={duplicate ? "" : name}
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          className="partner-motion-toggle"
          type="button"
          aria-controls="logo-mitra"
          aria-label={motionLabel}
          title={motionLabel}
          onClick={() => setPaused((current) => !current)}
        >
          <MotionIcon size={17} aria-hidden />
        </button>
      </div>
    </section>
  );
}
