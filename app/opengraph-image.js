import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "ACES: the CSE association of Sahrdaya College of Engineering & Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview card, generated at build time.
export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/aces-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        color: "white",
        background: "radial-gradient(circle at 15% 20%, #5b5ce0 0%, transparent 55%), #23246b",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={logoSrc} width={158} height={120} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: 6 }}>ACES</div>
          <div style={{ fontSize: 26, opacity: 0.8 }}>Association of Computer Engineering Students</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1 }}>
          Department of Computer Science and Engineering
        </div>
        <div style={{ fontSize: 30, opacity: 0.85 }}>
          Sahrdaya College of Engineering &amp; Technology, Kodakara
        </div>
      </div>
      <div style={{ display: "flex", gap: 16, fontSize: 24, opacity: 0.75 }}>
        <span>Events</span>·<span>Projects</span>·<span>Faculty</span>·<span>KTU study materials</span>
      </div>
    </div>,
    size,
  );
}
