import { ImageResponse } from "next/og";
export const alt = "MyStay — Homestay & cabin giữa thiên nhiên";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#fff8f1",
        color: "#ae542e",
        padding: 90,
      }}
    >
      <div style={{ fontSize: 100, fontWeight: 700 }}>MyStay</div>
      <div style={{ fontSize: 48, marginTop: 30 }}>Homestay & cabin</div>
      <div style={{ fontSize: 40, marginTop: 12 }}>
        Một chốn bình yên giữa thiên nhiên.
      </div>
    </div>,
    size,
  );
}
