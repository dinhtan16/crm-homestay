import Link from "../../../src/components/NavigationProgress";
import { notFound } from "next/navigation";
import { MapPin, ArrowLeft, ShieldCheck } from "lucide-react";
import { rooms } from "../../../src/data/content";
import { pageMetadata } from "../../../src/lib/metadata";
import {
  RoomGallery,
  RoomAmenities,
  BookingPlanner,
} from "../../../src/components/RoomExperience";
import LocationMap from "../../../src/components/LocationMap";
import RoomCard from "../../../src/components/RoomCard";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
} from "../../../src/components/ui/carousel";
import Faq from "../../../src/components/Faq";
import { Badge } from "../../../src/components/ui/card";
export function generateStaticParams() {
  return rooms.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  return room
    ? pageMetadata(
        `${room.name} — ${room.area}`,
        `${room.description} Xem tiện nghi, bản đồ khu vực và tính giá tham khảo.`,
        `/phong/${slug}`,
        room.image,
      )
    : { title: "Không tìm thấy phòng" };
}
export default async function RoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) notFound();
  return (
    <main id="main-content" className="inner-page page-container room-detail">
      <Link href="/phong" className="text-link">
        <ArrowLeft size={16} /> Tất cả phòng
      </Link>
      <div className="detail-heading">
        <div>
          <Badge>{room.type}</Badge>
          <h1>{room.name}</h1>
          <p>
            <MapPin size={17} />
            {room.area} · MyStay Homestay
          </p>
        </div>
      </div>
      <RoomGallery room={room} />
      <div className="detail-layout">
        <div className="detail-main">
          <section className="detail-section">
            <span className="eyebrow">THÔNG TIN PHÒNG</span>
            <h2>Không gian và tiện nghi</h2>
            <p>{room.description}</p>
            <RoomAmenities room={room} />
          </section>
          <section className="detail-section">
            <h2>Những điều nên biết</h2>
            <div className="policy-grid">
              <div>
                <h3>Nhận & trả phòng</h3>
                <p>
                  Khung giờ minh họa: nhận từ 14:00, trả trước 11:00. Thời gian
                  thực tế cần xác nhận với nơi lưu trú.
                </p>
              </div>
              <div>
                <h3>Nội quy lưu trú</h3>
                <p>
                  Không hút thuốc trong nhà, giữ yên tĩnh buổi tối và gom rác
                  đúng nơi. Yêu cầu thú cưng cần xác nhận riêng.
                </p>
              </div>
              <div>
                <h3>Giá & điều kiện hủy</h3>
                <p>
                  Giá mẫu theo đêm, chưa gồm thuế và phụ phí. Chưa có chính sách
                  hủy hay hoàn tiền áp dụng cho giao dịch thật.
                </p>
              </div>
              <div>
                <h3>Trước khi nhận phòng</h3>
                <p>
                  Kiểm tra thời tiết, phương tiện và xác nhận đường vào. Địa chỉ
                  chính xác sẽ cần đơn vị vận hành cung cấp.
                </p>
              </div>
            </div>
            <p className="info-note">
              <ShieldCheck size={20} /> Đây là hồ sơ phòng minh họa. Tiện nghi,
              hình ảnh và giá cần được xác minh trước khi cung cấp dịch vụ thật.
            </p>
          </section>
          <LocationMap area={room.area} />
        </div>
        <aside>
          <BookingPlanner room={room} />
        </aside>
      </div>
      <section className="detail-faq">
        <div>
          <span className="eyebrow">GIẢI ĐÁP</span>
          <h2>Câu hỏi thường gặp</h2>
        </div>
        <Faq />
      </section>
      <section className="section-space">
        <div className="section-top">
          <div>
            <span className="eyebrow">THÊM MỘT VÀI LỰA CHỌN</span>
            <h2>Các phòng khác tại MyStay</h2>
          </div>
          <Link href="/phong">Xem tất cả ↗</Link>
        </div>
        <Carousel label="Các phòng khác tại MyStay" className="rooms-carousel">
          <CarouselContent>
            {rooms
              .filter((other) => other.id !== room.id)
              .map((other) => (
                <RoomCard key={other.id} room={other} />
              ))}
          </CarouselContent>
          <CarouselControls />
        </Carousel>
      </section>
    </main>
  );
}
