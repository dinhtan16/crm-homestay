import BrandLoading from "./BrandLoading";
const labels = {
  home: ["Đang mở MyStay", "Một chút bình yên đang tới."],
  about: ["Đang mở câu chuyện MyStay", "Gặp nhau ở một nhịp chậm hơn."],
  rooms: ["Đang tìm phòng", "Một chốn vừa vặn đang chờ bạn."],
  room: ["Đang mở phòng của bạn", "Gom những điều nhỏ cho một ngày nghỉ."],
  news: [
    "Đang mở Góc MyStay",
    "Một chút cảm hứng cho thời gian lưu trú tiếp theo.",
  ],
  article: ["Đang mở câu chuyện", "Chậm một chút, đọc một điều hay."],
};
export default function PageLoading({
  kind = "home",
}: {
  kind?: keyof typeof labels;
}) {
  const [title] = labels[kind] || labels.home;
  return (
    <main id="main-content" className="route-loading" aria-busy="true">
      <BrandLoading title={title} />
    </main>
  );
}
