import { createHash } from "node:crypto";
import { isIP } from "node:net";
import {
  consumeApplicationChallenge,
  getApplicationUploadWait,
  saveApplication,
} from "../../../lib/applications-store";
import {
  applicationTurnstile,
  verifyApplicationChallenge,
} from "../../../lib/application-turnstile";
import { applicationLinkError } from "../../../lib/application-links";
import {
  maxDocumentSize,
  maxDocumentSizeMB,
  opportunityBySlug,
  receiptPattern,
  requiresApplicationGithub,
} from "../../../lib/vacancies";

export const runtime = "nodejs";

const maxRequestSize = maxDocumentSize + 32 * 1024;
const json = (data: unknown, status: number, headers?: Record<string, string>) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });

function applicationClientIp(request: Request) {
  // Use only the platform's forwarding header. Local traffic shares one quota.
  const ip = process.env.VERCEL === "1"
    ? request.headers.get("x-vercel-forwarded-for")?.trim()
    : undefined;
  return ip && isIP(ip) ? ip : "0.0.0.0";
}

function matchesOrigin(request: Request, origin: string) {
  const configuredOrigin = process.env.SEAL_SITE_ORIGIN;
  if (configuredOrigin) return origin === configuredOrigin;

  const requestUrl = new URL(request.url);
  // Next.js may construct the URL with its listen hostname. Use the incoming Host.
  const host = request.headers.get("host") || requestUrl.host;
  return origin === requestUrl.protocol + "//" + host.toLowerCase();
}

async function readMultipart(request: Request, contentType: string) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("empty");
  const parts: Uint8Array<ArrayBuffer>[] = [];
  let length = 0;
  for (;;) {
    const chunk = await reader.read();
    if (chunk.done) break;
    length += chunk.value.byteLength;
    if (length > maxRequestSize) {
      await reader.cancel();
      throw new Error("size");
    }
    parts.push(new Uint8Array(chunk.value));
  }
  return new Response(new Blob(parts), {
    headers: { "Content-Type": contentType },
  }).formData();
}

export async function POST(request: Request) {
  const origin = request.headers.get("Origin");
  if (origin && !matchesOrigin(request, origin))
    return json(
      { message: "Buka formulir dari situs SEAL, lalu coba kirim lagi." },
      403,
    );
  const type = request.headers.get("Content-Type") || "";
  if (!type.toLowerCase().startsWith("multipart/form-data;"))
    return json(
      { message: "Buka formulir magang untuk mengirim data dan CV." },
      415,
    );
  if (Number(request.headers.get("Content-Length")) > maxRequestSize)
    return json(
      { message: `Ukuran unggahan melebihi ${maxDocumentSizeMB} MB. Pilih CV yang lebih kecil.` },
      413,
    );
  try {
    const retryAfter = await getApplicationUploadWait(applicationClientIp(request));
    if (retryAfter > 0) {
      const minutes = Math.ceil(retryAfter / 60);
      return json(
        { message: `Terlalu banyak percobaan. Tunggu sekitar ${minutes} menit, lalu kirim lagi.` },
        429,
        { "Retry-After": String(retryAfter) },
      );
    }
  } catch {
    return json(
      { message: "Formulir sedang tidak tersedia. Coba kirim lagi sebentar lagi." },
      503,
    );
  }

  const turnstile = applicationTurnstile();
  if (turnstile.state === "unavailable") {
    return json({ message: "Verifikasi keamanan belum tersedia. Coba lagi nanti." }, 503);
  }
  if (turnstile.state === "enabled") {
    const token = request.headers.get("X-Turnstile-Token")?.trim() ?? "";
    try {
      const publicUrl = process.env.SEAL_SITE_ORIGIN || origin || request.url;
      const hostname = new URL(publicUrl).hostname;
      if (
        !(await verifyApplicationChallenge(token, hostname, turnstile)) ||
        !(await consumeApplicationChallenge(createHash("sha256").update(token).digest("hex")))
      ) {
        return json(
          { message: "Verifikasi keamanan belum berhasil atau sudah kedaluwarsa. Selesaikan verifikasi, lalu kirim lagi." },
          403,
        );
      }
    } catch {
      return json(
        { message: "Verifikasi keamanan sedang terganggu. Coba kirim lagi sebentar lagi." },
        503,
      );
    }
  }

  let data: FormData;
  try {
    data = await readMultipart(request, type);
  } catch (error) {
    const oversized = error instanceof Error && error.message === "size";
    return json(
      {
        message: oversized
          ? `Ukuran unggahan melebihi ${maxDocumentSizeMB} MB. Pilih CV yang lebih kecil.`
          : "Kami tidak bisa membaca isian formulir. Periksa isian, lalu coba kirim lagi.",
      },
      oversized ? 413 : 400,
    );
  }

  const value = (name: string) =>
    typeof data.get(name) === "string" ? String(data.get(name)).trim() : "";
  const id = value("submissionId");
  if (!receiptPattern.test(id))
    return json(
      {
        message:
          "Kami tidak mengenali nomor pengiriman ini. Muat ulang formulir untuk memulai kembali.",
      },
      400,
    );
  const item = opportunityBySlug(value("opportunity"));
  if (!item || item.status === "closed")
    return json(
      {
        message:
          "Formulir untuk program atau posisi ini tidak tersedia. Cek daftar magang untuk pilihan lain.",
      },
      409,
    );

  if (item.applicationUrl) {
    return json(
      {
        message:
          "Pendaftaran posisi ini dilakukan melalui formulir resmi SEAL.",
        redirectUrl: item.applicationUrl,
      },
      409,
    );
  }

  const purpose = item.status === "program" ? "private-preview" : "application";
  const declaredPurpose = value("purpose");
  if (
    (declaredPurpose || purpose === "application") &&
    declaredPurpose !== purpose
  ) {
    return json(
      {
        message:
          "Status pendaftaran sudah berubah. Muat ulang halaman untuk melihat formulir terbaru.",
      },
      409,
    );
  }

  const fields: Record<string, string> = {};
  const metadata: Record<string, string> = { opportunity: item.slug, purpose };
  const limits: Record<string, number> = {
    fullName: 120,
    email: 254,
    whatsapp: 25,
    institution: 180,
    major: 160,
    portfolio: 1500,
    note: 1800,
  };
  for (const [key, limit] of Object.entries(limits)) {
    const content = value(key);
    metadata[key] = content;
    if (!content && !["portfolio", "note"].includes(key))
      fields[key] = "Isi kolom ini.";
    else if (content.length > limit)
      fields[key] = "Gunakan maksimal " + limit + " karakter.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(metadata.email))
    fields.email = "Periksa format email, misalnya nama@contoh.com.";
  const phone = metadata.whatsapp.replace(/[\s()-]/g, "");
  if (!/^\+?[0-9]{8,15}$/.test(phone))
    fields.whatsapp =
      "Masukkan nomor WhatsApp yang terdiri dari 8 sampai 15 angka.";
  const portfolioError = applicationLinkError(metadata.portfolio, {
    requiredMessage: item.portfolioRequired
      ? "Masukkan tautan portofolio untuk melamar posisi ini."
      : undefined,
  });
  if (portfolioError) fields.portfolio = portfolioError;
  if (purpose === "application") {
    metadata.github = "";
    metadata.technicalTestResult = value("technicalTestResult");
    if (requiresApplicationGithub(item.slug)) {
      metadata.github = value("github");
      const githubError = applicationLinkError(metadata.github, {
        github: true,
        requiredMessage: "Masukkan tautan GitHub untuk posisi ini.",
      });
      if (githubError) fields.github = githubError;
    }
    const testError = applicationLinkError(metadata.technicalTestResult, {
      requiredMessage: "Masukkan tautan hasil Technical Test.",
    });
    if (testError) fields.technicalTestResult = testError;
  }
  if (value("consent") !== "yes")
    fields.consent = "Centang kotak persetujuan sebelum mengirim formulir.";
  const cv = data.get("cv");
  if (
    !cv ||
    typeof cv === "string" ||
    data.getAll("cv").length !== 1 ||
    !cv.name.toLowerCase().endsWith(".pdf") ||
    cv.size === 0 ||
    cv.size > maxDocumentSize ||
    (await cv.slice(0, 5).text()) !== "%PDF-"
  )
    fields.cv = `Pilih satu CV PDF berukuran maksimal ${maxDocumentSizeMB} MB.`;
  if (Object.keys(fields).length || !cv || typeof cv === "string")
    return json(
      { message: "Periksa isian yang ditandai di bawah ini.", fields },
      422,
    );

  try {
    const cvBytes = new Uint8Array(await cv.arrayBuffer());
    const fingerprint = createHash("sha256")
      .update(JSON.stringify(metadata))
      .update(cvBytes)
      .digest("hex");
    const result = await saveApplication({
      id,
      opportunity: item.slug,
      title: item.title,
      purpose,
      receivedAt: new Date().toISOString(),
      fingerprint,
      form: metadata,
      cv: cvBytes,
    });
    if (result === "conflict") {
      return json(
        {
          message:
            "Kami sudah menerima pengiriman dengan nomor ini. Untuk mengirim formulir baru, muat ulang halaman.",
        },
        409,
      );
    }
    return json({ id }, result === "created" ? 201 : 200);
  } catch {
    return json(
      {
        message:
          "Kami belum bisa memastikan formulir sudah tersimpan. Coba kirim lagi dari halaman ini.",
      },
      503,
    );
  }
}
