import Link from "next/link";
import { achievementHeading } from "../lib/seal-achievements";
import {
  careerBenefits,
  careerDescription,
  careerPositionsLabel,
  careerTitle,
} from "./_company/career-content";
import { programs } from "./_company/programs";
import ProgramCard from "./_company/program-card";
import ImpactStats from "./impact-stats";
import HomeHero from "./home-hero";
import HomePartners from "./home-partners";
import HomeStories from "./home-stories";
import "./home-motion.css";

export default function Home() {
  return (
    <main className="home-landing">
      <div className="home-hero-stage">
        <HomeHero />
      </div>
      <div className="home-program-panel">
        <HomePartners />
        <section
          id="program"
          className="wrap home-section home-drift"
          aria-labelledby="program-heading"
        >
          <div className="home-drift-content">
            <header className="section-head">
              <h2 id="program-heading">Program SEAL</h2>
            </header>
            <div className="program-grid">
              {programs.map((program) => (
                <ProgramCard key={program.slug} program={program} />
              ))}
            </div>
          </div>
        </section>
      </div>
      <section
        className="home-intern home-swipe"
        aria-labelledby="intern-heading"
      >
        <div className="wrap intern-feature">
          <div>
            <h2 id="intern-heading">{careerTitle}</h2>
            <p>{careerDescription}</p>
            <Link className="btn primary" href="/magang#peluang">
              {careerPositionsLabel}
            </Link>
          </div>
          <div className="benefits">
            {careerBenefits.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <span>
                  <Icon size={18} strokeWidth={1.5} aria-hidden />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        className="wrap home-impact home-drift"
        aria-labelledby="impact-heading"
      >
        <div className="home-drift-content">
          <h2 id="impact-heading">{achievementHeading}</h2>
          <ImpactStats />
          <Link className="text-action" href="/tentang#capaian">
            Lihat capaian lainnya
          </Link>
        </div>
      </section>
      <section
        id="cerita-peserta"
        className="story-section home-swipe"
        aria-labelledby="story-heading"
      >
        <div className="wrap story-inner">
          <div>
            <h2 id="story-heading">Cerita Peserta</h2>
            <p className="story-intro">
              Pengalaman peserta saat mengerjakan proyek dan belajar bersama tim
              di SEAL.
            </p>
          </div>
          <HomeStories />
        </div>
      </section>
    </main>
  );
}
