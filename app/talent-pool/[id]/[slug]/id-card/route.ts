import { PDFDocument, PrintScaling } from "pdf-lib";
import sharp from "sharp";
import { talentByRoute } from "../../../../../lib/talents";
import { cardHeightMm, cardWidthMm, renderIdentityCard } from "./artwork";

export const runtime = "nodejs";

const pointsPerMillimeter = 72 / 25.4;
const pngSideNames = { front: "depan", back: "belakang", both: "dua-sisi" };

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string; slug: string }> },
) {
  const { id, slug } = await params;
  const profile = talentByRoute(id, slug);
  if (!profile) return new Response("Profil tidak ditemukan.", { status: 404 });

  const url = new URL(request.url);
  const query = url.searchParams;
  const format = query.get("format") ?? "png";
  if (format !== "png" && format !== "pdf") {
    return new Response("Format tidak tersedia.", { status: 400 });
  }

  const side = query.get("side") ?? "front";
  if (side !== "front" && side !== "back" && side !== "both") {
    return new Response("Sisi kartu tidak tersedia.", { status: 400 });
  }

  // Next.js can substitute its listen hostname in request.url.
  const host = request.headers.get("host") ?? url.host;
  const profileUrl = new URL(
    `/talent-pool/${profile.id}/${profile.slug}`,
    `${url.protocol}//${host}`,
  ).href;
  const filename =
    format === "pdf"
      ? `seal-card-${profile.slug}.pdf`
      : `seal-card-${profile.slug}-${pngSideNames[side]}.png`;
  const headers = new Headers({
    "Content-Type": format === "pdf" ? "application/pdf" : "image/png",
    "Cache-Control":
      process.env.NODE_ENV === "development"
        ? "no-store"
        : "public, max-age=300",
    "X-Content-Type-Options": "nosniff",
  });
  if (format === "pdf" || query.get("download") === "1") {
    headers.set("Content-Disposition", `attachment; filename="${filename}"`);
  }
  if (format === "png" && side !== "both") {
    const png = await renderIdentityCard(profile, profileUrl, side);
    return new Response(new Uint8Array(png), { headers });
  }

  const [front, back] = await Promise.all([
    renderIdentityCard(profile, profileUrl, "front"),
    renderIdentityCard(profile, profileUrl, "back"),
  ]);

  if (format === "png") {
    const { width, height } = await sharp(front).metadata();
    const gap = 24;
    const png = await sharp({
      create: {
        width: width * 2 + gap,
        height,
        channels: 4,
        background: "transparent",
      },
    })
      .composite([
        { input: front, left: 0, top: 0 },
        { input: back, left: width + gap, top: 0 },
      ])
      .withMetadata({ density: 300 })
      .png()
      .toBuffer();
    return new Response(new Uint8Array(png), { headers });
  }

  const pdf = await PDFDocument.create();
  pdf.setTitle(`Kartu Nama SEAL - ${profile.name}`);
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None);
  for (const png of [front, back]) {
    const page = pdf.addPage([
      cardWidthMm * pointsPerMillimeter,
      cardHeightMm * pointsPerMillimeter,
    ]);
    const cardImage = await pdf.embedPng(png);
    page.drawImage(cardImage, {
      x: 0,
      y: 0,
      width: page.getWidth(),
      height: page.getHeight(),
    });
  }
  return new Response(new Uint8Array(await pdf.save()), { headers });
}
