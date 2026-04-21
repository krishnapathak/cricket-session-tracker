import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};

export const contentType = "image/png";

export default function Icon() {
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
          background: "#06140e",
          color: "#ecfdf3",
          border: "24px solid #22c55e",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 1 }}>CST</div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#eab308" }}>
          Cricket Tracker
        </div>
      </div>
    ),
    size,
  );
}
