import Link from "../../../src/components/NavigationProgress";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ArrowUpRight } from "lucide-react";
import { articles } from "../../../src/data/content";
import { siteUrl } from "../../../src/site";
import { pageMetadata } from "../../../src/lib/metadata";
import { Badge } from "../../../src/components/ui/card";
import { Button } from "../../../src/components/ui/button";
import ShareArticle from "../../../src/components/ShareArticle";
import ArticleCard from "../../../src/components/ArticleCard";
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) return { title: "Không tìm thấy bài viết" };
  const m = pageMetadata(a.title, a.excerpt, `/tin-tuc/${slug}`, a.image);
  return {
    ...m,
    openGraph: {
      ...m.openGraph,
      type: "article",
      publishedTime: a.date,
      authors: ["MyStay"],
    },
  };
}
export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) notFound();
  const json = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.excerpt,
    image: a.image,
    datePublished: a.date,
    author: { "@type": "Organization", name: "MyStay", url: siteUrl },
    mainEntityOfPage: `${siteUrl}/tin-tuc/${slug}`,
  };
  return (
    <main id="main-content" className="inner-page page-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(json).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/tin-tuc" className="text-link">
        <ArrowLeft size={16} /> Nhật ký MyStay
      </Link>
      <div className="article-title">
        <Badge>{a.category}</Badge>
        <h1>{a.title}</h1>
        <p>{a.excerpt}</p>
        <div className="article-byline">
          <span>Biên tập MyStay</span>
          <time dateTime={a.date}>{a.date.split("-").reverse().join("/")}</time>
          <span>
            <Clock size={15} />
            {a.minutes} phút đọc
          </span>
        </div>
        <ShareArticle />
      </div>
      <img
        className="article-cover"
        src={a.image}
        width="1600"
        height="1000"
        alt={a.title}
        fetchPriority="high"
      />
      <div className="article-body-layout">
        <aside className="article-toc">
          <strong>Trong câu chuyện này</strong>
          {a.sections.map(([title], i) => (
            <a key={title} href={`#phan-${i + 1}`}>
              {String(i + 1).padStart(2, "0")} · {title}
            </a>
          ))}
        </aside>
        <article className="article-prose">
          {a.sections.map(([title, body], i) => (
            <section key={title} id={`phan-${i + 1}`}>
              <h2>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
          <blockquote>
            Đi chậm một chút, để có thời gian nhận ra mình đang ở đâu.
          </blockquote>
          <p className="muted">
            Bài viết mang tính gợi ý chung. Thời tiết, quy định và điều kiện tại
            điểm đến có thể thay đổi; kiểm tra thông tin trước khi khởi hành.
            Ảnh minh họa từ Unsplash.
          </p>
          <div className="article-cta">
            <h3>Mang cảm hứng thành một chuyến đi?</h3>
            <p>
              Tìm căn nhà vừa với số người, ngân sách và cách bạn muốn nghỉ.
            </p>
            <Button asChild>
              <Link href="/phong">
                Khám phá căn nhà <ArrowUpRight size={18} />
              </Link>
            </Button>
          </div>
        </article>
      </div>
      <section className="section-space">
        <div className="section-top">
          <div>
            <span className="eyebrow">Ở LẠI VỚI CÂU CHUYỆN</span>
            <h2>Có thể bạn cũng muốn đọc.</h2>
          </div>
          <Link href="/tin-tuc">Xem tất cả ↗</Link>
        </div>
        <div className="cards">
          {articles
            .filter((x) => x.slug !== slug)
            .slice(0, 3)
            .map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
        </div>
      </section>
    </main>
  );
}
