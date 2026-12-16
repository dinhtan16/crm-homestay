import Link from "../../src/components/NavigationProgress";
import { ArrowUpRight } from "lucide-react";
import { articles } from "../../src/data/content";
import { pageMetadata } from "../../src/lib/metadata";
import NewsExplorer from "../../src/components/NewsExplorer";
import { Badge } from "../../src/components/ui/card";
export const metadata = pageMetadata(
  "Tin tức & cảm hứng",
  "Cẩm nang chọn homestay, gợi ý điểm đến Đà Lạt, Bảo Lộc, Măng Đen và những câu chuyện sống chậm từ MyStay.",
  "/tin-tuc",
);
export default function NewsPage() {
  const a = articles[0];
  return (
    <main id="main-content" className="inner-page page-container">
      <div className="page-intro">
        <span className="eyebrow">NHẬT KÝ NGOÀI KIA</span>
        <h1>
          Đi một chút.
          <br />
          <em>Mang về nhiều hơn.</em>
        </h1>
        <p>Câu chuyện nhỏ, cẩm nang hữu ích và những lý do để bạn lên đường.</p>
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
