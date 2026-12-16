import Link from "../../src/components/NavigationProgress";
import { ArrowUpRight } from "lucide-react";
import { articles } from "../../src/data/content";
import { pageMetadata } from "../../src/lib/metadata";
import NewsExplorer from "../../src/components/NewsExplorer";
import { Badge } from "../../src/components/ui/card";
export const metadata = pageMetadata(
  "Góc MyStay",
  "Hướng dẫn chọn phòng và tính chi phí lưu trú tại MyStay Chơn Thành, Bình Phước.",
  "/tin-tuc",
);
export default function NewsPage() {
  const a = articles[0];
  return (
    <main id="main-content" className="inner-page page-container">
      <div className="page-intro">
        <span className="eyebrow">MYSTAY HOMESTAY</span>
        <h1>
          Hướng dẫn <em>lưu trú</em>
        </h1>
        <p>
          Thông tin về phòng, chi phí và những điều cần biết khi nhận phòng.
        </p>
      </div>
      <Link href={`/tin-tuc/${a.slug}`} className="featured-article">
        <img
          src={a.image}
          width="1200"
          height="800"
          alt={a.title}
          fetchPriority="high"
        />
        <div>
          <Badge>CÂU CHUYỆN NỔI BẬT</Badge>
          <h2>{a.title}</h2>
          <p>{a.excerpt}</p>
          <span className="text-link">
            Đọc câu chuyện <ArrowUpRight size={20} />
          </span>
        </div>
      </Link>
      <section className="section-space">
        <NewsExplorer />
      </section>
    </main>
  );
}
