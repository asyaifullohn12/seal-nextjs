"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, UserRound } from "lucide-react";
import DirectorySearch from "../directory-search";
import { CardPageSize, CardPagination, useCardPagination } from "../card-pagination";
import type { Talent } from "../../lib/talents";

type DirectoryProfile = Pick<
  Talent,
  | "id"
  | "slug"
  | "name"
  | "role"
  | "area"
  | "campus"
  | "text"
  | "imageWidth"
  | "imageHeight"
  | "hasPortrait"
>;

export default function Directory({
  profiles,
}: {
  profiles: DirectoryProfile[];
}) {
  const [q, setQ] = useState("");
  const [area, setArea] = useState("");
  const searchField = useRef<HTMLInputElement>(null);
  const matches = profiles.filter(
    (p) =>
      (!area || p.area === area) &&
      [p.name, p.role, p.campus, p.area]
        .join(" ")
        .toLocaleLowerCase("id")
        .includes(q.trim().toLocaleLowerCase("id")),
  );
  const pagination = useCardPagination(matches.length);
  const areas = [...new Set(profiles.map(({ area }) => area))].sort((a, b) => a.localeCompare(b, "id"));

  return (
    <div>
      <div
        className="directory-controls"
        role="search"
        aria-label="Cari dan filter profil"
      >
        <DirectorySearch
          label="Cari profil"
          placeholder="Nama, peran, kampus"
          value={q}
          onChange={(value) => { setQ(value); pagination.resetPage(); }}
          inputRef={searchField}
        />
        <label className="directory-field">
          Bidang
          <span className="directory-control directory-select">
            <select
              className="field-control"
              data-filled={area !== ""}
              value={area}
              onChange={(e) => { setArea(e.target.value); pagination.resetPage(); }}
            >
              <option value="">Semua bidang</option>
              {areas.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
            <ChevronDown className="directory-icon" size={16} aria-hidden />
          </span>
        </label>
      </div>
      <CardPageSize pagination={pagination} itemLabel="profil">
        {(q || area) && (
          <button
            className="directory-reset"
            type="button"
            aria-label="Reset pencarian dan filter"
            onClick={() => {
              setQ("");
              setArea("");
              pagination.resetPage();
              searchField.current?.focus();
            }}
          >
            Reset
          </button>
        )}
      </CardPageSize>
      {matches.length ? (
        <div className="talent-directory-grid">
          {matches.slice(pagination.start, pagination.start + pagination.size).map((p) => (
            <Link
              key={p.id}
              className="talent-card"
              aria-labelledby={`talent-name-${p.id}`}
              href={`/talent-pool/${p.id}/${p.slug}`}
            >
              <header className="talent-card-header">
                {p.hasPortrait === false ? (
                  <span className="talent-avatar-placeholder"><UserRound size={28} aria-hidden /></span>
                ) : (
                <img
                  src={`/media/company/talent-${p.id}.webp`}
                  alt=""
                  loading="lazy"
                  width={p.imageWidth}
                  height={p.imageHeight}
                />
                )}
                <div>
                  <h3 id={`talent-name-${p.id}`}>{p.name}</h3>
                  <p className="talent-role">{p.role}</p>
                </div>
              </header>
              <div className="talent-card-body">
                <p className="talent-card-campus">{p.campus}</p>
                <p>{p.text}</p>
              </div>
              <span className="talent-card-action" aria-hidden>
                Lihat profil
                <ArrowRight size={17} aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="cp-empty">
          <h3>Tidak Ada Profil yang Cocok</h3>
          <p>Coba ganti kata kunci atau hapus filter.</p>
        </div>
      )}
      <CardPagination pagination={pagination} label="Halaman profil" />
    </div>
  );
}
