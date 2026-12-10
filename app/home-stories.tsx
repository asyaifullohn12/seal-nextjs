"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const stories = [
  {
    name: "Muhammad Ferry Fernanda",
    role: "Data Scientist",
    photo: "/media/ferry.webp",
    quote:
      "Banyak banget pelajaran yang didapat dari real case project industri, mulai dari teknis sampai ke manajemen development-nya.",
  },
  {
    name: "Zeinia Usman",
    role: "Business Development · MagangHub Kemnaker",
    photo: "/media/company/person-2.webp",
    quote: "Magang di SEAL itu seru banget dan penuh pengalaman baru.",
  },
  {
    name: "Nimas Virda Auliya",
    role: "Marketing · Magang Mandiri",
    photo: "/media/company/talent-342.webp",
    quote:
      "Pengalaman ini mengasah kemampuan saya dalam content marketing, strategic communication, dan audience oriented copywriting.",
  },
];

export default function HomeStories() {
  const [current, setCurrent] = useState(0);

  function move(step: number) {
    setCurrent((index) => (index + step + stories.length) % stories.length);
  }

  return (
    <div className="home-stories">
      <div
        className="home-stories-slides"
        aria-live="polite"
        aria-atomic="true"
      >
        {stories.map((story, index) => (
          <figure
            key={story.name}
            className="home-story"
            aria-hidden={index !== current}
          >
            <blockquote>“{story.quote}”</blockquote>
            <figcaption>
              <img
                src={story.photo}
                width={48}
                height={48}
                alt=""
                loading="lazy"
              />
              <div>
                <strong>{story.name}</strong>
                <span>{story.role}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
      <div
        className="home-stories-controls"
        role="group"
        aria-label="Jelajahi cerita peserta"
      >
        <span className="home-stories-count" aria-hidden="true">
          {current + 1} / {stories.length}
        </span>
        <button
          type="button"
          aria-label="Cerita sebelumnya"
          onClick={() => move(-1)}
        >
          <ArrowLeft size={18} aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Cerita berikutnya"
          onClick={() => move(1)}
        >
          <ArrowRight size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}
