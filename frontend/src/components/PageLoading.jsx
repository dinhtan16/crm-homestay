import { Skeleton } from "./ui/skeleton";
import { Sparkles } from "lucide-react";
const labels = {
  home: ["Đang mở MyStay", "Một chút bình yên đang tới."],
  about: ["Đang mở câu chuyện MyStay", "Gặp nhau ở một nhịp chậm hơn."],
  rooms: ["Đang tìm những căn nhà", "Một chốn vừa vặn đang chờ bạn."],
  room: ["Đang mở căn nhà của bạn", "Gom những điều nhỏ cho một ngày nghỉ."],
  news: [
    "Đang mở nhật ký ngoài kia",
    "Một chút cảm hứng cho chuyến đi tiếp theo.",
  ],
  article: ["Đang mở câu chuyện", "Chậm một chút, đọc một điều hay."],
};
export default function PageLoading({ kind = "home" }) {
  const [title, description] = labels[kind] || labels.home;
  const detail = kind === "room";
  const article = kind === "article";
  return (
    <main
      id="main-content"
      className={`inner-page page-container page-loading loading-${kind}`}
      aria-busy="true"
    >
      <div className="loading-heading" role="status">
        <span className="loading-symbol">
          <Sparkles size={23} />
        </span>
        <div>
          <span className="eyebrow">MYSTAY · CHỜ MỘT NHỊP</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
      <div aria-hidden="true">
        {detail || article ? (
          <>
            <Skeleton className="skeleton-line skeleton-title" />
            <Skeleton className="skeleton-cover" />
            <div className="skeleton-columns">
              <div>
                <Skeleton className="skeleton-line" />
                <Skeleton className="skeleton-line" />
                <Skeleton className="skeleton-paragraph" />
              </div>
              <Skeleton className="skeleton-panel" />
            </div>
          </>
        ) : kind === "about" ? (
          <>
            <Skeleton className="skeleton-cover" />
            <div className="skeleton-columns">
              <Skeleton className="skeleton-panel" />
              <Skeleton className="skeleton-panel" />
            </div>
          </>
        ) : (
          <>
            <Skeleton className="skeleton-search" />
            <div className="skeleton-card-grid">
              {Array.from({ length: 6 }, (_, i) => (
                <div className="skeleton-card" key={i}>
                  <Skeleton className="skeleton-photo" />
                  <Skeleton className="skeleton-line" />
                  <Skeleton className="skeleton-line skeleton-short" />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
