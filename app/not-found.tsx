import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap missing-page">
      <h1>Halaman Tidak Ditemukan</h1>
      <p>
        Alamat yang Anda buka tidak tersedia atau mungkin sudah dipindahkan.
      </p>
      <div>
        <Link className="btn primary" href="/">
          Kembali ke beranda
        </Link>
        <Link className="btn secondary" href="/magang">
          Lihat peluang magang
        </Link>
      </div>
    </main>
  );
}
