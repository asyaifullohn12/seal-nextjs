"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Script from "next/script";
import { FileText } from "lucide-react";
import { applicationLinkError } from "../../../../lib/application-links";
import { maxDocumentSize, maxDocumentSizeMB } from "../../../../lib/vacancies";

type TurnstileWidget = { siteKey: string; action: string };

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: {
        sitekey: string;
        action: string;
        theme: "auto" | "light" | "dark";
        size: "flexible" | "compact";
        "response-field": false;
        callback: (token: string) => void;
        "expired-callback": () => void;
        "error-callback": () => void;
      }) => string;
      reset: (id: string) => void;
      remove: (id: string) => void;
    };
  }
}

type Field = {
  name: string;
  label: string;
  type?: string;
  inputMode?: "text" | "email" | "tel" | "url";
  autoComplete?: string;
  maxLength?: number;
  optional?: boolean;
  full?: boolean;
  hint?: string;
};

const profileFields: Field[] = [
  {
    name: "email",
    label: "Email",
    type: "email",
    inputMode: "email",
    autoComplete: "email",
    maxLength: 254,
  },
  { name: "fullName", label: "Nama lengkap", autoComplete: "name" },
  {
    name: "institution",
    label: "Asal universitas atau institusi",
    autoComplete: "organization",
    maxLength: 180,
  },
  { name: "major", label: "Program studi", maxLength: 160 },
  {
    name: "whatsapp",
    label: "Nomor WhatsApp",
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    maxLength: 25,
    hint: "Gunakan nomor aktif dengan awalan 08 atau +62.",
  },
];

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

function validateSubmission(
  data: FormData,
  portfolioRequired: boolean,
  githubRequired: boolean,
  preview: boolean,
) {
  const fields: Record<string, string> = {};
  const text = (name: string) => {
    const raw = data.get(name);
    return typeof raw === "string" ? raw.trim() : "";
  };

  for (const item of profileFields) {
    const val = text(item.name);
    const limit = item.maxLength ?? 120;
    if (!val) fields[item.name] = `Isi ${item.label.toLowerCase()}.`;
    else if (val.length > limit)
      fields[item.name] = `Gunakan maksimal ${limit} karakter.`;
  }

  const email = text("email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fields.email = "Periksa format email, misalnya nama@contoh.com.";
  }

  const whatsapp = text("whatsapp");
  const phone = whatsapp.replace(/[\s()-]/g, "");
  if (whatsapp && !/^\+?[0-9]{8,15}$/.test(phone)) {
    fields.whatsapp =
      "Masukkan nomor WhatsApp yang terdiri dari 8 sampai 15 angka.";
  }

  const portfolioError = applicationLinkError(text("portfolio"), {
    requiredMessage: portfolioRequired
      ? "Masukkan tautan portofolio untuk melamar posisi ini."
      : undefined,
  });
  if (portfolioError) fields.portfolio = portfolioError;
  if (!preview) {
    if (githubRequired) {
      const githubError = applicationLinkError(text("github"), {
        github: true,
        requiredMessage: "Masukkan tautan GitHub untuk posisi ini.",
      });
      if (githubError) fields.github = githubError;
    }
    const testError = applicationLinkError(text("technicalTestResult"), {
      requiredMessage: "Masukkan tautan hasil Technical Test.",
    });
    if (testError) fields.technicalTestResult = testError;
  }

  const cv = data.get("cv");
  if (
    !cv ||
    typeof cv === "string" ||
    !cv.size ||
    cv.size > maxDocumentSize ||
    !cv.name.toLowerCase().endsWith(".pdf")
  ) {
    fields.cv = `Pilih satu CV PDF berukuran maksimal ${maxDocumentSizeMB} MB.`;
  }

  if (data.get("consent") !== "yes") {
    fields.consent = "Centang kotak persetujuan sebelum mengirim formulir.";
  }

  return fields;
}

export default function ApplicationForm({
  slug,
  preview,
  portfolioRequired,
  githubRequired,
  technicalTestUrl,
  turnstile,
}: {
  slug: string;
  preview: boolean;
  portfolioRequired: boolean;
  githubRequired: boolean;
  technicalTestUrl: string;
  turnstile?: TurnstileWidget;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [fileLabel, setFileLabel] = useState("");
  const [focusField, setFocusField] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const submission = useRef("");
  const locked = useRef(false);
  const challengeContainer = useRef<HTMLDivElement>(null);
  const challengeId = useRef<string | null>(null);
  const challengeToken = useRef("");
  const [challengeStatus, setChallengeStatus] = useState("");
  const [challengeReady, setChallengeReady] = useState(false);

  useEffect(() => {
    const container = challengeContainer.current;
    if (!challengeReady || !turnstile || !container) return;
    const widget = window.turnstile;
    if (!widget) {
      setChallengeStatus("Verifikasi tidak bisa dimuat. Muat ulang halaman.");
      return;
    }

    try {
      const theme = document.documentElement.dataset.theme;
      const id = widget.render(container, {
        sitekey: turnstile.siteKey,
        action: turnstile.action,
        theme: theme === "dark" || theme === "light" ? theme : "auto",
        size: container.clientWidth < 300 ? "compact" : "flexible",
        "response-field": false,
        callback(token) {
          challengeToken.current = token;
          setChallengeStatus("");
        },
        "expired-callback"() {
          challengeToken.current = "";
          setChallengeStatus("Verifikasi sedang diperbarui.");
        },
        "error-callback"() {
          challengeToken.current = "";
          setChallengeStatus("Verifikasi belum berhasil. Tunggu percobaan ulang atau muat ulang halaman.");
        },
      });
      challengeId.current = id;
      return () => {
        challengeId.current = null;
        challengeToken.current = "";
        widget.remove(id);
      };
    } catch {
      setChallengeStatus("Verifikasi tidak bisa dimuat. Muat ulang halaman.");
    }
  }, [challengeReady, turnstile]);

  useEffect(() => {
    if (!focusField) return;
    const form = formRef.current;
    (focusField === "submit-error"
      ? form?.querySelector<HTMLElement>(".career-notice")
      : form?.querySelector<HTMLElement>(`[name="${CSS.escape(focusField)}"]`)
    )?.focus();
    setFocusField("");
  }, [focusField]);

  function clearError(name: string) {
    setErrors((old) => {
      if (!old[name]) return old;
      const next = { ...old };
      delete next[name];
      return next;
    });
    setNotice("");
  }

  function errorText(name: string) {
    return (
      errors[name] && (
        <p className="career-error" id={`error-${name}`}>
          {errors[name]}
        </p>
      )
    );
  }

  function errorProps(name: string, hint?: string) {
    return {
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby":
        [hint, errors[name] ? `error-${name}` : null]
          .filter(Boolean)
          .join(" ") || undefined,
    };
  }

  function field({
    name,
    label,
    type = "text",
    inputMode,
    autoComplete,
    maxLength = 120,
    optional,
    full,
    hint,
  }: Field) {
    const hintId = hint ? `hint-${name}` : undefined;
    return (
      <div className={full ? "career-field full" : "career-field"} key={name}>
        <label htmlFor={`apply-${name}`}>
          {label}{" "}
          {optional ? (
            <span>(opsional)</span>
          ) : (
            <span className="career-field-required" aria-hidden>
              *
            </span>
          )}
        </label>
        <input
          className="field-control"
          id={`apply-${name}`}
          name={name}
          type={type}
          placeholder=" "
          inputMode={inputMode}
          autoComplete={autoComplete}
          required={!optional}
          maxLength={maxLength}
          {...errorProps(name, hintId)}
          onChange={() => clearError(name)}
        />
        {hint && (
          <span className="career-hint" id={hintId}>
            {hint}
          </span>
        )}
        {errorText(name)}
      </div>
    );
  }

  function showErrors(message: string, fields: Record<string, string> = {}) {
    setNotice(message);
    setErrors(fields);
    setFocusField(Object.keys(fields)[0] || "submit-error");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const data = new FormData(event.currentTarget);
    const clientErrors = validateSubmission(
      data,
      portfolioRequired,
      githubRequired,
      preview,
    );
    const errorCount = Object.keys(clientErrors).length;
    if (errorCount > 0) {
      showErrors(
        `Periksa ${errorCount} kolom yang ditandai di bawah ini.`,
        clientErrors,
      );
      return;
    }
    const token = challengeToken.current;
    if (turnstile && !token) {
      showErrors("Selesaikan verifikasi keamanan sebelum mengirim lamaran.");
      return;
    }
    if (!submission.current) submission.current = crypto.randomUUID();
    data.set("submissionId", submission.current);
    data.set("opportunity", slug);
    data.set("purpose", preview ? "private-preview" : "application");
    locked.current = true;
    setBusy(true);
    setErrors({});
    setNotice("");
    try {
      const response = await fetch("/api/lamaran", {
        method: "POST",
        headers: turnstile ? { "X-Turnstile-Token": token } : undefined,
        body: data,
      });
      if (response.status === 413) {
        showErrors("Ukuran unggahan melebihi batas.", {
          cv: `Pilih CV PDF berukuran maksimal ${maxDocumentSizeMB} MB.`,
        });
        return;
      }
      const result = (await response.json()) as {
        id?: string;
        message?: string;
        fields?: Record<string, string>;
      };
      if (response.ok && result.id) {
        window.location.assign(
          "/magang/konfirmasi/" + encodeURIComponent(result.id),
        );
        return;
      }
      showErrors(
        result.message || "Kami belum bisa mengirim formulir. Coba lagi.",
        result.fields,
      );
    } catch {
      showErrors(
        "Kami belum bisa memastikan formulir sudah terkirim. Periksa koneksi, lalu coba kirim lagi dari halaman ini.",
      );
    } finally {
      challengeToken.current = "";
      locked.current = false;
      setBusy(false);
      if (challengeId.current !== null) window.turnstile?.reset(challengeId.current);
    }
  }

  return (
    <form
      ref={formRef}
      method="post"
      encType="multipart/form-data"
      onSubmit={submit}
      noValidate
      className="career-form"
      aria-busy={busy}
    >
      <p className="career-required">Kolom bertanda * wajib diisi.</p>
      {notice && (
        <div role="alert" tabIndex={-1} className="career-notice">
          {notice}
        </div>
      )}
      <fieldset className="career-form-panel">
        <legend>Data Pelamar</legend>
        <div className="career-fields">{profileFields.map(field)}</div>
      </fieldset>
      <fieldset className="career-form-panel">
        <legend>Dokumen dan Tautan</legend>
        <div className="career-fields">
          <div className="career-field full">
            <label htmlFor="apply-cv">
              Unggah CV{" "}
              <span className="career-field-required" aria-hidden>
                *
              </span>
            </label>
            <div
              className="career-upload field-control"
              data-filled={fileLabel !== ""}
            >
              <FileText aria-hidden />
              <span>
                <strong>{fileLabel || "Pilih CV PDF"}</strong>
                <small id="cv-hint">Format PDF, ukuran maksimal {maxDocumentSizeMB} MB</small>
              </span>
              <input
                id="apply-cv"
                name="cv"
                type="file"
                accept=".pdf,application/pdf"
                required
                {...errorProps("cv", "cv-hint")}
                onChange={(event) => {
                  clearError("cv");
                  const file = event.target.files?.[0];
                  setFileLabel(
                    file ? `${file.name} · ${formatFileSize(file.size)}` : "",
                  );
                }}
              />
            </div>
            {errorText("cv")}
          </div>
          {field({
            name: "portfolio",
            label: "Tautan portofolio",
            type: "url",
            inputMode: "url",
            optional: !portfolioRequired,
            full: !githubRequired,
            maxLength: 1500,
            hint: "Tautan ke karya atau proyek yang ingin Anda tunjukkan.",
          })}
          {!preview &&
            githubRequired &&
            field({
              name: "github",
              label: "Tautan GitHub",
              type: "url",
              inputMode: "url",
              maxLength: 1500,
              hint: "Gunakan tautan profil atau repositori.",
            })}
          {!preview && (
            <div className="full career-test-link-field">
              {field({
                name: "technicalTestResult",
                label: "Tautan hasil Technical Test",
                type: "url",
                inputMode: "url",
                maxLength: 1500,
                hint: "Pastikan tim SEAL dapat membuka tautan hasil Anda.",
              })}
              <a
                className="career-text-link"
                href={technicalTestUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka soal Technical Test (tab baru)
              </a>
            </div>
          )}
        </div>
      </fieldset>
      <label className="career-consent">
        <input
          required
          type="checkbox"
          name="consent"
          value="yes"
          {...errorProps("consent")}
          onChange={() => clearError("consent")}
        />
        {preview
          ? "Saya menggunakan identitas dan CV contoh untuk uji coba."
          : "Saya setuju data dan berkas saya disimpan untuk seleksi posisi ini."}
      </label>
      {errorText("consent")}
      {turnstile && (
        <div>
          <Script
            id="seal-turnstile"
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={() => setChallengeReady(true)}
            onError={() => setChallengeStatus("Verifikasi tidak bisa dimuat. Muat ulang halaman.")}
          />
          <div ref={challengeContainer} aria-label="Verifikasi keamanan Cloudflare" />
          {challengeStatus && <p className="career-hint" role="status">{challengeStatus}</p>}
        </div>
      )}
      <div className="career-form-actions">
        <Link className="btn secondary" href={`/magang/${slug}`}>
          Batal
        </Link>
        <button type="submit" className="btn primary" disabled={busy}>
          {busy
            ? "Mengirim…"
            : preview
              ? "Kirim formulir uji"
              : "Kirim lamaran"}
        </button>
      </div>
      <p className="career-submit-status" role="status">
        {busy ? "Kami sedang menyimpan formulir dan CV." : ""}
      </p>
    </form>
  );
}
