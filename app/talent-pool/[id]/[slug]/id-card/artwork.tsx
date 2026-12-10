/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import qrcode from "qrcode-generator";
import sharp from "sharp";
import type { Talent } from "../../../../../lib/talents";

export type CardSide = "front" | "back";
export const cardWidthMm = 85.6;
export const cardHeightMm = 53.98;

const width = 1011;
const height = 638;
const mediaDirectory = join(process.cwd(), "public", "media");
const pngUrl = (bytes: Buffer) =>
  `data:image/png;base64,${bytes.toString("base64")}`;

async function renderQr(profileUrl: string) {
  const qr = qrcode(0, "M");
  qr.addData(profileUrl);
  qr.make();
  const quietModules = 4;
  const modules = qr.getModuleCount() + quietModules * 2;
  const cellSize = Math.floor(286 / modules);
  const bytes = Buffer.from(
    qr.createDataURL(cellSize, quietModules * cellSize).split(",")[1],
    "base64",
  );

  return {
    size: modules * cellSize,
    src: pngUrl(await sharp(bytes).png().toBuffer()),
  };
}

export async function renderIdentityCard(
  profile: Talent,
  profileUrl: string,
  side: CardSide,
) {
  const isFront = side === "front";
  const [logo, qr] = await Promise.all([
    readFile(join(mediaDirectory, "seal-light.png")),
    isFront ? renderQr(profileUrl) : null,
  ]);

  const image = new ImageResponse(
    qr ? (
      <div
        style={{
          width,
          height,
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #1b1816 35%, #583420)",
          color: "#fff6e8",
        }}
      >
        <div
          style={{
            position: "absolute",
            display: "flex",
            top: -196,
            right: -166,
            width: 602,
            height: 1030,
            borderRadius: 301,
            border: "2px solid #694531",
          }}
        />
        <div
          style={{
            position: "absolute",
            display: "flex",
            top: -162,
            right: -170,
            width: 567,
            height: 962,
            borderRadius: 284,
            background:
              "linear-gradient(154deg, #fff5e1 24%, #ffd9a7 57%, #f7a365)",
          }}
        />
        <img
          src={pngUrl(logo)}
          width={216}
          height={69}
          alt="SEAL"
          style={{ position: "absolute", top: 61, left: 64 }}
        />
        <div
          style={{
            position: "absolute",
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            left: 64,
            top: 198,
            bottom: 73,
            width: 495,
          }}
        >
          <div
            style={{
              color: "#ffc28d",
              fontSize: 25,
              fontWeight: 700,
              marginBottom: 22,
            }}
          >
            Talent Pool
          </div>
          <div
            style={{
              fontSize: profile.name.length > 28 ? 56 : 65,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: -1.7,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              width: 43,
              height: 3,
              background: "#fb994f",
              margin: "24px 0 16px",
            }}
          />
          <div
            style={{
              color: "#ffd0a9",
              fontSize: 34,
              lineHeight: 1.16,
            }}
          >
            {profile.role}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            display: "flex",
            top: (height - qr.size) / 2 - 9,
            left: 811 - qr.size / 2 - 9,
            background: "#fff",
            padding: 9,
            borderRadius: 16,
            boxShadow: "0 14px 34px #5329152b",
          }}
        >
          <img src={qr.src} width={qr.size} height={qr.size} alt="" />
        </div>
      </div>
    ) : (
      <div
        style={{
          width,
          height,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          color: "#fdf1e2",
          position: "relative",
          background: "linear-gradient(145deg, #241e19, #171514 70%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            display: "flex",
            left: 28,
            right: 28,
            top: 28,
            bottom: 28,
            border: "1px solid #624534",
          }}
        />
        <div
          style={{
            position: "absolute",
            display: "flex",
            width: 580,
            height: 580,
            borderRadius: 290,
            border: "1px solid #744b32",
            right: -310,
            bottom: -316,
          }}
        />
        <div
          style={{
            position: "absolute",
            display: "flex",
            width: 490,
            height: 490,
            borderRadius: 245,
            border: "1px solid #67422e",
            right: -243,
            bottom: -282,
          }}
        />
        <img src={pngUrl(logo)} width={370} height={118} alt="SEAL" />
        <div
          style={{
            width: 54,
            height: 3,
            marginTop: 30,
            marginBottom: 23,
            background: "#f48135",
          }}
        />
        <div
          style={{
            color: "#f5c397",
            fontSize: 23,
            fontWeight: 700,
            letterSpacing: 5,
          }}
        >
          TALENT POOL
        </div>
      </div>
    ),
    { width, height },
  );

  return sharp(Buffer.from(await image.arrayBuffer()))
    .withMetadata({ density: 300 })
    .png()
    .toBuffer();
}
