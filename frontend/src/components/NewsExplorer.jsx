"use client";
import { useState } from "react";
import { Search, ArrowLeft, ArrowRight } from "lucide-react";
import { articles, categories } from "../data/content";
import { normalize } from "../lib/booking";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import StableRegion from "./StableRegion";
import ArticleCard from "./ArticleCard";
export default function NewsExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [page, setPage] = useState(1);
  const filtered = articles.filter(
    (a) =>
      (category === "Tất cả" || a.category === category) &&
      normalize(`${a.title} ${a.excerpt}`).includes(normalize(query)),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / 4));
  return (
    <div className="news-results-region">
      <div className="news-toolbar">
        <div className="category-tabs" aria-label="Chuyên mục">
          {categories.map((c) => (
            <Button
              key={c}
              variant={category === c ? "default" : "outline"}
              aria-pressed={category === c}
              onClick={() => {
                setCategory(c);
                setPage(1);
              }}
            >
              {c}
            </Button>
          ))}
        </div>
        <div className="search-keyword">
          <Search size={18} />
          <Input
            aria-label="Tìm bài viết"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Tìm một câu chuyện…"
          />
        </div>
      </div>
      <p className="muted" aria-live="polite">
        {filtered.length} bài viết · Cảm hứng và cẩm nang từ MyStay
      </p>
      <StableRegion page={page}>
        {filtered.length ? (
          <>
            <div className="news-grid result-reveal">
              {filtered.slice((page - 1) * 4, page * 4).map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
            <div className="pagination" aria-live="polite">
              <Button
                variant="outline"
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
              >
                <ArrowLeft size={16} /> Trước
              </Button>
              <span>
                Trang {page} / {pages}
              </span>
              <Button
                variant="outline"
                disabled={page >= pages}
                onClick={() => setPage(page + 1)}
              >
                Sau <ArrowRight size={16} />
              </Button>
            </div>
          </>
        ) : (
          <Card className="empty-state">
            <h3>Chưa thấy câu chuyện bạn tìm</h3>
            <p>Thử từ khóa ngắn hơn hoặc chuyên mục khác.</p>
            <Button
              onClick={() => {
                setCategory("Tất cả");
                setQuery("");
                setPage(1);
              }}
            >
              Xem tất cả bài viết
            </Button>
          </Card>
        )}
      </StableRegion>
    </div>
  );
}
