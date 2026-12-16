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
      "Khám phá homestay và cabin giữa thiên nhiên tại Đà Lạt và Bảo Lộc.",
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
