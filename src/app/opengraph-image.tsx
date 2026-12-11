import { ImageResponse } from "next/og";

// Imagem que aparece quando você manda o link no WhatsApp/Instagram.
export const alt = "Um convite pra você 💌";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Imagem() {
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
          background:
            "radial-gradient(circle at 20% 10%, #6b2a8f 0%, transparent 45%), radial-gradient(circle at 85% 20%, #3d2a9e 0%, transparent 45%), linear-gradient(180deg, #0c0621 0%, #1d0f42 60%, #4a1d63 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", fontSize: 150, marginBottom: 10 }}>💌🦄</div>
        <div style={{ display: "flex", fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Um convite pra você</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 18, color: "#ffc4e3" }}>abre aí, é rapidinho ✨</div>
      </div>
    ),
    size,
  );
}
