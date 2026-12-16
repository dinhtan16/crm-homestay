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
      <Link href={`/tin-tuc/${article.slug}`} className="article-link">
        <div className="article-image">
          <img
            src={article.image}
            width="700"
            height="480"
            loading="lazy"
            alt=""
          />
          <Badge>{article.category}</Badge>
        </div>
        <div className="article-meta">
          <time dateTime={article.date}>
            {article.date.split("-").reverse().join("/")}
          </time>
          <span>
            <Clock size={13} /> {article.minutes} phút đọc
          </span>
        </div>
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
        <span className="article-read">
          Đọc câu chuyện <ArrowUpRight size={17} />
        </span>
      </Link>
    </article>
  );
}
