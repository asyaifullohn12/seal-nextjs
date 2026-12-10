"use client";

import Link from "next/link";

export default function ErrorPage({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <main className="wrap page-feedback">
      <h1>Halaman Belum Bisa Ditampilkan</h1>
      <p>Coba muat ulang halaman untuk melanjutkan.</p>
      <div className="hero-actions">
        <button className="btn primary" type="button" onClick={retry}>
          Muat ulang halaman
        </button>
        <Link className="btn secondary" href="/">
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
