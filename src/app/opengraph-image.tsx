import { ImageResponse } from "next/og";

// Imagen que aparece al compartir la web por WhatsApp, redes, etc.
export const alt = "SANDIN 3D · Diseño exclusivo, impreso en 3D";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#fffdf9", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 48 48">
            <path d="M24 5 43 14.5 24 24 5 14.5Z" fill="#f9b10b" />
            <path d="M5 22 24 31.5 43 22M5 30 24 39.5 43 30" fill="none" stroke="#111" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800, letterSpacing: 2, color: "#111" }}>
            SANDIN&nbsp;<span style={{ color: "#f9b10b" }}>3D</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, lineHeight: 1, color: "#111" }}>
          <span>Diseño exclusivo,</span>
          <span style={{ color: "#f9b10b" }}>impreso en 3D.</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#3a3a3a" }}>Impresión 3D para restaurantes, hostelería y eventos</div>
        <div style={{ position: "absolute", right: 0, top: 0, width: 24, height: "100%", background: "#f9b10b" }} />
      </div>
    ),
    size,
  );
}
