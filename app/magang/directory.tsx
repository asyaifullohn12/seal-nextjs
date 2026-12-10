"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import DirectorySearch from "../directory-search";
import { CardPageSize, CardPagination, useCardPagination } from "../card-pagination";
import {
  internshipWorkDetails,
  opportunities,
  statusLabel,
  type Opportunity,
} from "../../lib/vacancies";

const statusOrder = ["urgent", "open", "closed"] as const;
const positions = statusOrder.flatMap((status) =>
  opportunities.filter((item) => item.status === status),
);
const categories = Array.from(new Set(positions.map((item) => item.category)));

export default function Directory({
  positionTags,
  initialStatus,
}: {
  positionTags: Record<string, string[] | undefined>;
  initialStatus: "active" | "";
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState<string>(initialStatus);
  const searchField = useRef<HTMLInputElement>(null);
  const term = search.trim().toLocaleLowerCase("id");
  const visible = positions.filter(
    (item) =>
      (!category || item.category === category) &&
      (status === "active"
        ? item.status !== "closed"
        : !status || item.status === status) &&
      [
        item.title,
        item.category,
        item.summary,
        ...(positionTags[item.slug] ?? item.skills),
      ]
        .join(" ")
        .toLocaleLowerCase("id")
        .includes(term),
  );

  const pagination = useCardPagination(visible.length);

  function reset() {
    pagination.resetPage();
    setSearch("");
    setCategory("");
    setStatus("");
    searchField.current?.focus();
  }

  return (
    <section
      className="wrap career-directory"
      id="peluang"
      aria-label="Daftar posisi magang"
      tabIndex={-1}
    >
      <div
        className="directory-controls directory-controls-three"
        role="search"
        aria-label="Cari dan filter posisi magang"
      >
        <DirectorySearch
          label="Cari posisi"
          placeholder="Misalnya Frontend Developer"
          value={search}
          onChange={(value) => { setSearch(value); pagination.resetPage(); }}
          inputRef={searchField}
        />
        <label className="directory-field">
          Bidang
          <span className="directory-control directory-select">
            <select
              className="field-control"
              data-filled={category !== ""}
              value={category}
              onChange={(e) => { setCategory(e.target.value); pagination.resetPage(); }}
            >
              <option value="">Semua bidang</option>
              {categories.map((value) => (
                <option key={value} value={value}>
                  {value === "Bisnis & operasional"
                    ? "Bisnis & Operasi"
                    : value}
                </option>
              ))}
            </select>
            <ChevronDown className="directory-icon" aria-hidden size={16} />
          </span>
        </label>
        <label className="directory-field">
          Status
          <span className="directory-control directory-select">
            <select
              className="field-control"
              data-filled={status !== ""}
              value={status}
              onChange={(e) => { setStatus(e.target.value); pagination.resetPage(); }}
            >
              <option value="">Semua status</option>
              <option value="active">Semua posisi terbuka</option>
              {statusOrder.map((value) => (
                <option key={value} value={value}>
                  {statusLabel[value]}
                </option>
              ))}
            </select>
            <ChevronDown className="directory-icon" aria-hidden size={16} />
          </span>
        </label>
      </div>
      <CardPageSize pagination={pagination} itemLabel="posisi">
        {(search || category || status) && (
          <button
            type="button"
            className="directory-reset"
            aria-label="Reset pencarian dan filter"
            onClick={reset}
          >
            Reset
          </button>
        )}
      </CardPageSize>
      {visible.length ? (
        <div className="career-jobs">
          {visible.slice(pagination.start, pagination.start + pagination.size).map((item) => (
            <OpportunityCard
              key={item.slug}
              item={item}
              topicTags={positionTags[item.slug] ?? item.skills}
            />
          ))}
        </div>
      ) : (
        <div className="career-empty">
          <h2>Posisi Belum Ditemukan</h2>
          <p>Coba kata kunci atau filter lain.</p>
        </div>
      )}
      <CardPagination pagination={pagination} label="Halaman posisi" />
    </section>
  );
}

function OpportunityCard({
  item,
  topicTags,
}: {
  item: Opportunity;
  topicTags: string[];
}) {
  const { duration, arrangement } = internshipWorkDetails(item);
  const workTags = [duration, arrangement?.split(" · ", 1)[0]];

  return (
    <Link
      className="career-job"
      data-status={item.status}
      href={`/magang/${item.slug}`}
      aria-labelledby={`role-${item.slug}`}
    >
      <div className="career-job-head">
        <span className="career-job-cat">{item.category}</span>
        <span className="career-badge" data-status={item.status}>
          {statusLabel[item.status]}
        </span>
      </div>
      <h2 id={`role-${item.slug}`}>{item.title}</h2>
      <p>{item.summary}</p>
      <ul
        className="career-tags career-job-tags career-job-work-tags"
        role="list"
        aria-label="Durasi dan sistem kerja"
      >
        {workTags.filter(Boolean).map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <ul
        className="career-tags career-job-tags career-job-skill-tags"
        role="list"
        aria-label="Keahlian terkait"
      >
        {topicTags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="career-job-footer">
        <span>{item.status === "closed" ? item.period : "Magang Mandiri"}</span>
        <span className="career-job-action">
          Lihat posisi
          <ArrowRight size={18} aria-hidden />
        </span>
      </div>
    </Link>
  );
}
