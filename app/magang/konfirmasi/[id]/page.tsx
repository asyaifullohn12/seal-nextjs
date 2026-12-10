import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { findReceipt } from "../../../../lib/applications-store";
import { notFound } from "next/navigation";
import { officialProgram, receiptPattern } from "../../../../lib/vacancies";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Konfirmasi Pendaftaran",
  robots: { index: false, follow: false },
};
export default async function ReceiptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!receiptPattern.test(id)) notFound();
  const saved = await findReceipt(id);
  if (!saved) notFound();
  const preview = saved.purpose !== "application";
  const title = saved.title;
  const date = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "long",
    timeZone: "Asia/Jakarta",
  }).format(saved.receivedAt);
  return (
    <div className="wrap career-receipt">
      <div className="career-check">
        <Check size={30} aria-hidden />
      </div>
      <h1>{preview ? "Formulir Uji Tersimpan" : "Lamaran Berhasil Dikirim"}</h1>
      <p className="career-lead">
        {preview
          ? "Kami sudah menyimpan data dan CV contoh. Untuk pengumuman seleksi, buka Instagram SEAL."
          : "Kami sudah menyimpan formulir dan CV Anda. Catat nomor konfirmasi sebagai bukti pengiriman."}
      </p>
      <dl className="career-receipt-data">
        <div>
          <dt>{preview ? "Program" : "Posisi"}</dt>
          <dd>{title}</dd>
        </div>
        <div>
          <dt>Tanggal</dt>
          <dd>{date}</dd>
        </div>
        <div>
          <dt>Nomor konfirmasi</dt>
          <dd>
            <code>{id}</code>
          </dd>
        </div>
      </dl>
      <div className="career-receipt-actions">
        {preview && (
          <a href={officialProgram} className="btn primary">
            Buka Instagram SEAL
          </a>
        )}
        <Link
          href="/magang#peluang"
          className={"btn " + (preview ? "secondary" : "primary")}
        >
          Kembali ke daftar magang
        </Link>
      </div>
    </div>
  );
}
