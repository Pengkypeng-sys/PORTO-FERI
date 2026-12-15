import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE } from "@/data/site";

const TITLE = `${SITE.name} · Full Stack Developer`;

export const alt = TITLE;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/brand/feri-mark-512.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
          background: "#0b0b12",
        }}
      >
        {/* Lencana putih supaya biru tua logo terbaca di latar gelap, sama seperti header situs. */}
        <div style={{ display: "flex", background: "#ffffff", borderRadius: 56, padding: 28 }}>
          <img src={src} width={240} height={240} alt="" />
        </div>
        <div style={{ display: "flex", fontSize: 56, color: "#ffffff", letterSpacing: "0.01em" }}>{TITLE}</div>
        <div style={{ display: "flex", width: 120, height: 10, borderRadius: 5, background: "#b6ff2e" }} />
      </div>
    ),
    { ...size },
  );
}
