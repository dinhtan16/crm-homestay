import '../src/style.css';
import { siteUrl, isPublicSite } from '../src/site';

const title = 'Raus — Homestay & cabin giữa thiên nhiên';
const description = 'Khám phá homestay và cabin tại Đà Lạt, Bảo Lộc cùng Raus. Tìm chốn nghỉ riêng tư giữa thiên nhiên, xem giá tham khảo và lên kế hoạch cho những ngày bình yên.';
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: '%s | Raus' },
  description,
  robots: { index: isPublicSite, follow: isPublicSite },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', locale: 'vi_VN', siteName: 'Raus', title, description, url: '/',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Raus — Những căn nhà nhỏ. Những ngày thật rộng.' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
};
export default function RootLayout({ children }) {
  return <html lang="vi"><body>{children}</body></html>;
}
