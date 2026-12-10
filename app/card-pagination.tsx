"use client";

import { useRef } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import "./card-pagination.css";

const sizes = [9, 15, 21, 30];
const defaultSize = sizes[0];

export function useCardPagination(total: number) {
  const params = useSearchParams();
  const requestedSize = Number(params.get("limit"));
  const size = sizes.includes(requestedSize) ? requestedSize : defaultSize;
  const requestedPage = Number(params.get("page"));
  const pages = Math.max(1, Math.ceil(total / size));
  const page = Number.isSafeInteger(requestedPage)
    ? Math.min(pages, Math.max(1, requestedPage))
    : 1;
  const start = (page - 1) * size;
  const anchor = useRef<HTMLDivElement>(null);

  function update(nextPage: number, nextSize: number, replace = false) {
    const url = new URL(window.location.href);
    if (nextPage > 1) url.searchParams.set("page", String(nextPage));
    else url.searchParams.delete("page");
    if (nextSize !== defaultSize) url.searchParams.set("limit", String(nextSize));
    else url.searchParams.delete("limit");
    if (url.href === window.location.href) return;
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
  }

  return {
    total,
    page,
    pages,
    size,
    start,
    anchor,
    resetPage: () => update(1, size, true),
    setSize: (nextSize: number) => update(1, nextSize),
    setPage: (nextPage: number) => {
      if (nextPage < 1 || nextPage > pages || nextPage === page) return;
      update(nextPage, size);
      anchor.current?.focus();
    },
  };
}
type Pagination = ReturnType<typeof useCardPagination>;

export function CardPageSize({
  pagination: { total, start, size, setSize, anchor },
  itemLabel,
  children,
}: {
  pagination: Pagination;
  itemLabel: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="card-page-toolbar" ref={anchor} tabIndex={-1}>
      <div className="card-page-meta">
        <p role="status">
          {total ? `${start + 1}–${Math.min(start + size, total)} dari ${total} ${itemLabel}` : `0 ${itemLabel}`}
        </p>
        {children}
      </div>
      <label className="card-page-size">
        Per halaman
        <span className="directory-control directory-select">
          <select className="field-control" value={size} onChange={(event) => setSize(Number(event.target.value))}>
            {sizes.map((value) => <option key={value}>{value}</option>)}
          </select>
          <ChevronDown className="directory-icon" size={16} aria-hidden />
        </span>
      </label>
    </div>
  );
}

export function CardPagination({
  pagination: { page, pages, setPage },
  label,
}: {
  pagination: Pagination;
  label: string;
}) {
  if (pages === 1) return null;

  const first = Math.min(Math.max(1, page - 1), Math.max(1, pages - 2));
  const numbers = [...new Set([
    1,
    ...Array.from({ length: Math.min(3, pages) }, (_, index) => first + index),
    pages,
  ])];

  return (
    <nav className="card-page-nav" aria-label={label}>
      <button type="button" aria-label="Halaman sebelumnya" disabled={page === 1} onClick={() => setPage(page - 1)}>
        <ChevronLeft size={18} aria-hidden />
      </button>
      {numbers.map((number, index) => (
        <span className="card-page-number" key={number}>
          {index > 0 && number - numbers[index - 1] > 1 && <span aria-hidden>…</span>}
          <button
            type="button"
            aria-label={`Halaman ${number}`}
            aria-current={number === page ? "page" : undefined}
            onClick={() => setPage(number)}
          >
            {number}
          </button>
        </span>
      ))}
      <button type="button" aria-label="Halaman berikutnya" disabled={page === pages} onClick={() => setPage(page + 1)}>
        <ChevronRight size={18} aria-hidden />
      </button>
    </nav>
  );
}
