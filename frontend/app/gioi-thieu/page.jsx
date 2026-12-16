import Link from "../../src/components/NavigationProgress";
import { Leaf, Heart, Sun, Compass, ArrowUpRight, MapPin } from "lucide-react";
import { photo, destinations } from "../../src/data/content";
import { pageMetadata } from "../../src/lib/metadata";
import { Button } from "../../src/components/ui/button";
import { Card } from "../../src/components/ui/card";
import Faq from "../../src/components/Faq";
import ContactDraft from "../../src/components/ContactDraft";
export const metadata = pageMetadata(
  "Câu chuyện MyStay",
  "Gặp MyStay: những căn nhà nhỏ giữa thiên nhiên, triết lý nghỉ chậm, điểm đến và câu hỏi thường gặp cho chuyến đi của bạn.",
  "/gioi-thieu",
);
export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="about-hero">
        <img
          data-glisse-backdrop
          crossOrigin="anonymous"
          src={photo("photo-1441974231531-c6227db76b6e", 2000)}
          width="2000"
          height="1200"
          alt="Ánh sáng buổi sáng trong rừng xanh"
          fetchPriority="high"
        />
        <div className="shade" />
        <div className="page-container">
          <span className="eyebrow">CHÀO BẠN, CHÚNG MÌNH LÀ MYSTAY</span>
          <h1>
            Một nơi để ở.
            <br />
            <em>Nhiều điều để nhớ.</em>
          </h1>
          <p>
            Chúng mình tin một chuyến đi đẹp không cần đi thật xa.
            <br />
            Chỉ cần một nơi khiến bạn muốn ở lại thêm chút nữa.
          </p>
        </div>
      </section>
      <div className="page-container">
        <section className="about-story section-space">
          <div>
            <span className="eyebrow">BẮT ĐẦU TỪ NHỮNG ĐIỀU NHỎ</span>
            <h2>
              Một căn nhà.
              <br />
              Một khoảng thở.
            </h2>
          </div>
          <div>
            <p>
              MyStay được xây dựng từ một ý tưởng giản dị: làm cho việc tìm một
              chốn nghỉ giữa thiên nhiên trở nên dễ chịu hơn. Thay vì vội vã xem
              thật nhiều, bạn có thể bắt đầu từ cách mình muốn nghỉ.
            </p>
            <p>
              Một cabin cho hai người, nhà gỗ cho gia đình hay góc studio vừa đủ
              cho vài ngày đổi nhịp. Những không gian khác nhau, cùng một mong
              muốn: có thời gian cho mình và người đi cùng.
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
            {[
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
                "Tự do khám phá",
                "Tìm hiểu khu vực, lưu căn nhà mình thích và lên một kế hoạch linh hoạt trước chuyến đi.",
              ],
            ].map(([Icon, title, text]) => (
              <Card key={title}>
                <Icon size={28} />
                <h3>{title}</h3>
                <p>{text}</p>
              </Card>
            ))}
          </div>
        </section>
        <section className="section-space">
          <div className="section-top">
            <div>
              <span className="eyebrow">CHỌN MỘT KHOẢNG TRỜI</span>
              <h2>Những vùng đất để nghỉ chậm.</h2>
            </div>
            <Link href="/phong">Tìm căn nhà ↗</Link>
          </div>
          <div className="destination-grid">
            {Object.entries(destinations).map(([name, data], i) => (
              <Link
                key={name}
                href={`/phong?diem-den=${encodeURIComponent(name)}`}
                className="destination-card"
              >
                <img
                  src={photo(
                    [
                      "photo-1441974231531-c6227db76b6e",
                      "photo-1449844908441-8829872d2607",
                      "photo-1449158743715-0a90ebb6d2d8",
                    ][i],
                  )}
                  alt={`Cảm hứng thiên nhiên cho ${name}`}
                  width="700"
                  height="600"
                  loading="lazy"
                />
                <div>
                  <h3>
                    <MapPin size={20} />
                    {name}
                  </h3>
                  <p>{data.description}</p>
                  <span>
                    Khám phá căn nhà <ArrowUpRight size={17} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="how-it-works">
          <span className="eyebrow">MỘT CHUYẾN ĐI, BA BƯỚC NHẸ NHÀNG</span>
          <h2>Từ một ý nghĩ đến một chốn nghỉ.</h2>
          <div className="steps-grid">
            {[
              [
                "01",
                "Tìm chốn vừa vặn",
                "Lọc điểm đến, số khách, ngân sách và những tiện nghi bạn cần.",
              ],
              [
                "02",
                "Nhìn kỹ một chút",
                "Đọc thông tin, xem ảnh minh họa, tìm hiểu khu vực và tính giá lưu trú.",
              ],
              [
                "03",
                "Lưu lại dự định",
                "Lưu hoặc tải kế hoạch về để chia sẻ với người đi cùng. Chưa phát sinh giao dịch.",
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
            <span className="eyebrow">TRƯỚC KHI BẠN LÊN ĐƯỜNG</span>
            <h2>Có thể bạn đang thắc mắc.</h2>
            <p>Nói rõ một chút, để chuyến đi nhẹ hơn.</p>
          </div>
          <Faq />
        </section>
        <section id="lien-he" className="contact-section section-space">
          <div>
            <span className="eyebrow">MỘT LỜI CHÀO LÀ ĐỦ</span>
            <h2>
              Chuyến đi của bạn
              <br />
              bắt đầu từ đâu?
            </h2>
            <p>
              Lưu một lời nhắn cho kế hoạch tiếp theo hoặc khám phá các căn nhà
              trước khi quyết định.
            </p>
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
