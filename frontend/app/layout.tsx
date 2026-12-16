import "lenis/dist/lenis.css";
import "react-day-picker/style.css";
import "glisse/styles.css";
import "../src/style.css";
import localFont from "next/font/local";
import { NavigationProvider } from "../src/components/NavigationProgress";
import SiteShell from "../src/components/SiteShell";

const googleSans = localFont({
  src: "../src/fonts/GoogleSansVariable.ttf",
  variable: "--font-google-sans",
  display: "swap",
  weight: "100 900",
});
import { siteUrl, isPublicSite } from "../src/site";

const title = "MyStay — Homestay tại Chơn Thành, Bình Phước";
const description =
  "MyStay Homestay tại Chơn Thành, Bình Phước. Xem phòng, tiện nghi và giá lưu trú tham khảo.";
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | MyStay" },
  description,
  robots: { index: isPublicSite, follow: isPublicSite },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "MyStay",
    title,
    description,
    url: "/",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "MyStay — Homestay tại Chơn Thành, Bình Phước",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};
export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="vi" className={googleSans.variable}>
      <body>
        <NavigationProvider>
          <SiteShell>{children}</SiteShell>
        </NavigationProvider>
      </body>
    </html>
  );
}
