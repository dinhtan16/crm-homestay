import { photo } from "../../src/data/content";
import RoomsExplorer from "../../src/components/RoomsExplorer";
import { parseRoomSearch } from "../../src/lib/room-search";
import { pageMetadata } from "../../src/lib/metadata";
export const metadata = pageMetadata(
  "Chọn phòng & homestay",
  "Chọn phòng tại MyStay Homestay, Chơn Thành, Bình Phước theo số khách, tiện nghi và giá mỗi đêm.",
  "/phong",
);
export default async function RoomsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const initial = parseRoomSearch(await searchParams);
  return (
    <main id="main-content" className="inner-page page-container rooms-page">
      <div className="rooms-intro">
        <div>
          <h1>
            Chọn phòng <em>MyStay</em>
          </h1>
          <p>
            Chơn Thành, Bình Phước · Giá tham khảo theo đêm. Dữ liệu mẫu chưa
            phản ánh tình trạng phòng trống.
          </p>
        </div>
        <img
          className="rooms-interior"
          src={photo("photo-1616486338812-3dadae4b4ace", 800)}
          alt="Không gian sinh hoạt minh họa"
        />
      </div>
      <RoomsExplorer key={JSON.stringify(initial)} initial={initial} />
    </main>
  );
}
