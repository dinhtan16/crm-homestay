import Link from "../../src/components/NavigationProgress";
import { Leaf, Heart, Sun, Compass, ArrowUpRight } from "lucide-react";
import { photo } from "../../src/data/content";
import { pageMetadata } from "../../src/lib/metadata";
import { Button } from "../../src/components/ui/button";
import { Card } from "../../src/components/ui/card";
import Faq from "../../src/components/Faq";
import ContactDraft from "../../src/components/ContactDraft";
export const metadata = pageMetadata(
  "Câu chuyện MyStay",
  "MyStay Homestay tại Chơn Thành, Bình Phước. Thông tin phòng và hướng dẫn lưu trú.",
  "/gioi-thieu",
);
export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="about-hero">
        <img
          data-glisse-backdrop
          crossOrigin="anonymous"
          src={photo("photo-1616486338812-3dadae4b4ace", 2000)}
          width="2000"
          height="1200"
          alt="Không gian homestay minh họa"
          fetchPriority="high"
        />
        <div className="shade" />
        <div className="page-container">
          <span className="eyebrow">CHÀO BẠN, CHÚNG MÌNH LÀ MYSTAY</span>
          <h1>
            MyStay Homestay
            <br />
            <em>Chơn Thành, Bình Phước</em>
          </h1>
          <p>Một nơi nghỉ chân khi bạn đến công tác hoặc về thăm người thân.</p>
        </div>
      </section>
      <div className="page-container">
        <section className="about-story section-space">
          <div>
            <span className="eyebrow">BẮT ĐẦU TỪ NHỮNG ĐIỀU NHỎ</span>
            <h2>
              Một phòng.
              <br />
              Một khoảng thở.
            </h2>
          </div>
          <div>
            <p>
              MyStay là một homestay ở Chơn Thành, Bình Phước. Bạn có thể xem
              từng phòng, so sánh tiện nghi và tính chi phí theo số đêm ở.
            </p>
            <p>
              Ở một mình hay cùng gia đình, bạn có thể chọn phòng theo số khách
              và nhu cầu sinh hoạt.
            </p>
            <p className="muted">
              Website hiện là bản trải nghiệm sản phẩm. Bộ sưu tập phòng và nội
              dung giới thiệu là minh họa cho trải nghiệm MyStay đang hướng tới.
            </p>
          </div>
        </section>
        <section className="values-section">
          <span className="eyebrow">NHỮNG ĐIỀU CHÚNG MÌNH GIỮ LẠI</span>
          <h2>Ít hơn. Nhưng có ý nghĩa hơn.</h2>
          <div className="value-cards">
            {(
              [
                [
                  Leaf,
                  "Gần thiên nhiên",
                  "Ưu tiên không gian để ngắm một mảng xanh, nghe tiếng gió và cảm nhận nhịp ngày chậm lại.",
                ],
                [
                  Heart,
                  "Vừa vặn với bạn",
                  "Thông tin rõ ràng về sức chứa, tiện nghi và mức giá để bạn chọn theo nhu cầu thực tế.",
                ],
                [
                  Sun,
                  "Đủ đầy điều giản dị",
                  "Một giấc ngủ dễ chịu, một góc ngồi ấm áp và đủ khoảng trống để không phải làm gì.",
                ],
                [
                  Compass,
                  "Chủ động chọn phòng",
                  "Lưu phòng yêu thích để xem lại trước khi liên hệ.",
                ],
              ] as const
            ).map(([Icon, title, text]) => (
              <Card key={title}>
                <Icon size={28} />
                <h3>{title}</h3>
                <p>{text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="how-it-works">
          <span className="eyebrow">HƯỚNG DẪN CHỌN PHÒNG</span>
          <h2>Từ một ý nghĩ đến một chốn nghỉ.</h2>
          <div className="steps-grid">
            {[
              [
                "01",
                "Tìm chốn vừa vặn",
                "Lọc theo loại phòng, số khách, ngân sách và những tiện nghi bạn cần.",
              ],
              [
                "02",
                "Nhìn kỹ một chút",
                "Đọc thông tin, xem ảnh minh họa, tìm hiểu khu vực và tính giá lưu trú.",
              ],
              [
                "03",
                "Đặt phòng",
                "Nhập họ tên và số điện thoại, nhấn Đặt phòng và giữ mã đơn để đối chiếu.",
              ],
            ].map(([n, t, d]) => (
              <Card key={n}>
                <span className="step-number">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Card>
            ))}
          </div>
        </section>
        <section id="faq" className="section-space faq-section">
          <div>
            <span className="eyebrow">TRƯỚC KHI NHẬN PHÒNG</span>
            <h2>Có thể bạn đang thắc mắc.</h2>
            <p>Thông tin về giá phòng và thời gian lưu trú.</p>
          </div>
          <Faq />
        </section>
        <section id="lien-he" className="contact-section section-space">
          <div>
            <span className="eyebrow">MỘT LỜI CHÀO LÀ ĐỦ</span>
            <h2>Bạn cần hỏi thêm về phòng?</h2>
            <p>Ghi lại câu hỏi về ngày ở, số khách hoặc tiện nghi bạn cần.</p>
            <Button asChild>
              <Link href="/phong">
                Tìm nơi nghỉ <ArrowUpRight size={18} />
              </Link>
            </Button>
          </div>
          <ContactDraft />
        </section>
      </div>
    </main>
  );
}
