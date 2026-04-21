import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#06140e",
          color: "#ecfdf3",
          border: "10px solid #22c55e",
          fontFamily: "sans-serif",
          fontSize: 54,
          fontWeight: 800,
        }}
      >
        CST
      </div>
    ),
    size,
  );
}
