import Link from "./NavigationProgress";
import { ArrowUpRight, Clock } from "lucide-react";
import { Badge } from "./ui/card";
export default function ArticleCard({
  article,
}: {
  article: (typeof import("../data/content").articles)[number];
}) {
  return (
    <article className="article-card">
      <Link href={`/tin-tuc/${article.slug}`} className="article-image">
        <img
          src={article.image}
          width="700"
          height="480"
          loading="lazy"
          alt={article.title}
        />
        <Badge>{article.category}</Badge>
      </Link>
      <div className="article-meta">
        <time dateTime={article.date}>
          {article.date.split("-").reverse().join("/")}
        </time>
        <span>
          <Clock size={13} /> {article.minutes} phút đọc
        </span>
      </div>
      <h3>
        <Link href={`/tin-tuc/${article.slug}`}>{article.title}</Link>
      </h3>
      <p>{article.excerpt}</p>
      <Link className="text-link" href={`/tin-tuc/${article.slug}`}>
        Đọc câu chuyện <ArrowUpRight size={17} />
      </Link>
    </article>
  );
}
