"use client";

import { Download, Maximize2, X } from "lucide-react";
import { useId, useRef } from "react";
import type { Talent } from "../../lib/talents";

type Identity = Pick<Talent, "id" | "slug" | "name" | "role">;

export default function TalentIdentityCard({ profile }: { profile: Identity }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const cardPath = `/talent-pool/${profile.id}/${profile.slug}/id-card`;
  const frontPath = `${cardPath}?side=front`;
  const backPath = `${cardPath}?side=back`;
  const downloads = (
    <div className="talent-id-actions">
      <a
        className="btn secondary"
        href={`${cardPath}?side=both&download=1`}
        download
        aria-label="Unduh PNG dua sisi"
      >
        <Download size={16} aria-hidden /> Unduh PNG
      </a>
      <a
        className="btn secondary"
        href={`${cardPath}?format=pdf`}
        download
        aria-label="Unduh PDF dua sisi"
      >
        <Download size={16} aria-hidden /> Unduh PDF
      </a>
    </div>
  );

  return (
    <section className="talent-id-card" aria-label="Kartu nama Talent SEAL">
      <h2>Kartu Nama</h2>
      <button
        className="talent-id-preview"
        type="button"
        ref={preview}
        onClick={() => dialog.current?.showModal()}
        aria-label={`Perbesar kartu nama ${profile.name}`}
        aria-haspopup="dialog"
      >
        <img src={frontPath} alt="" width={1011} height={638} loading="lazy" />
        <span className="talent-id-zoom-icon" aria-hidden>
          <Maximize2 size={16} />
        </span>
      </button>
      {downloads}
      <p className="talent-id-size">Dua sisi · 85,60 × 53,98 mm</p>
      <dialog
        ref={dialog}
        className="talent-id-dialog"
        aria-labelledby={titleId}
        onClose={() => preview.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="talent-id-dialog-content">
          <header>
            <h2 id={titleId}>Kartu Nama</h2>
            <button
              type="button"
              className="btn secondary"
              aria-label="Tutup preview"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} aria-hidden />
            </button>
          </header>
          <div
            className="talent-id-dialog-cards"
            role="group"
            aria-label="Sisi kartu nama"
            tabIndex={0}
          >
            <figure>
              <figcaption>Depan</figcaption>
              <img
                src={frontPath}
                alt={`${profile.name}, ${profile.role}, dengan kode QR ke profil ini.`}
                width={1011}
                height={638}
                loading="lazy"
              />
            </figure>
            <figure>
              <figcaption>Belakang</figcaption>
              <img
                src={backPath}
                alt="Logo SEAL Talent Pool."
                width={1011}
                height={638}
                loading="lazy"
              />
            </figure>
          </div>
          {downloads}
        </div>
      </dialog>
    </section>
  );
}
