import Homestay from "../src/Homestay";
import { siteUrl } from "../src/site";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "MyStay",
    url: siteUrl,
    inLanguage: "vi-VN",
    description:
      "MyStay Homestay tại Chơn Thành, Bình Phước. Xem phòng, tiện nghi và giá lưu trú tham khảo.",
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Homestay />
    </>
  );
}
