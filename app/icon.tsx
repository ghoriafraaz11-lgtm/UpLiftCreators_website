import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFFFFF",
          borderRadius: 8,
        }}
      >
        <span style={{ fontSize: 20, fontWeight: 900, color: "#0A0A0A" }}>U</span>
      </div>
    ),
    { ...size }
  );
}
