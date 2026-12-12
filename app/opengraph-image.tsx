import { ImageResponse } from "next/og";

export const alt = "Mikael Vieira Magalhães — Desenvolvedor Backend (PHP, Moodle, Node.js, Python)";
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
          padding: "0 80px",
          background: "#020617",
          borderTop: "10px solid #34d399",
          color: "#f1f5f9",
        }}
      >
        <div style={{ fontSize: 30, color: "#34d399", marginBottom: 24 }}>mikael.dev</div>
        <div style={{ fontSize: 72, fontWeight: 700 }}>Mikael Vieira Magalhães</div>
        <div style={{ fontSize: 44, color: "#94a3b8", marginTop: 16 }}>Desenvolvedor Backend</div>
        <div style={{ fontSize: 36, color: "#cbd5e1", marginTop: 16 }}>PHP · Moodle · Node.js · Python · APIs REST</div>
        <div style={{ fontSize: 28, color: "#64748b", marginTop: 72 }}>portfolio-mikael-nu.vercel.app</div>
      </div>
    ),
    size
  );
}
