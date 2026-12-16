import RoomsExplorer from "../../src/components/RoomsExplorer";
import { parseRoomSearch } from "../../src/lib/room-search";
import { pageMetadata } from "../../src/lib/metadata";
export const metadata = pageMetadata(
  "Chọn phòng & homestay",
  "Tìm cabin, nhà gỗ, studio và villa tại Đà Lạt, Bảo Lộc, Măng Đen. Lọc số khách, tiện nghi, giá và khám phá khu vực trên bản đồ.",
  "/phong",
);
export default async function RoomsPage({ searchParams }) {
  const initial = parseRoomSearch(await searchParams);
  return (
    <main id="main-content" className="inner-page page-container">
      <div className="page-intro">
        <span className="eyebrow">CĂN NHÀ TIẾP THEO CỦA BẠN</span>
        <h1>
          Mỗi chuyến đi,
          <br />
          <em>một chốn vừa vặn.</em>
        </h1>
        <p>
          Tìm một căn nhà theo cách bạn muốn nghỉ. Còn lại, cứ để ngày trôi
          chậm.
        </p>
        <span className="demo-label">
          Bộ sưu tập trải nghiệm · Thông tin & giá mẫu
        </span>
      </div>
      <RoomsExplorer key={JSON.stringify(initial)} initial={initial} />
    </main>
  );
}
