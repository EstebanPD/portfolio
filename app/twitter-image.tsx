import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/content";

export const alt = `${siteConfig.name} — Full Stack Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0a0a12 0%, #15111f 60%, #0a0a12 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -80,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(139,92,246,0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -140,
            left: -60,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(236,72,153,0.35) 0%, rgba(236,72,153,0) 70%)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", fontSize: 28, color: "#22d3ee", fontFamily: "monospace" }}>
          {"</> Full Stack Developer"}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            color: "#f2f2fa",
            marginTop: 24,
            lineHeight: 1.1,
          }}
        >
          Esteban Pinilla
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            marginTop: 4,
            lineHeight: 1.1,
            background: "linear-gradient(90deg, #a78bfa, #f472b6, #22d3ee)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Delgado
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#c9c9dd", marginTop: 28 }}>
          React · Next.js · Node.js · NestJS · TypeScript
        </div>
      </div>
    ),
    { ...size }
  );
}
