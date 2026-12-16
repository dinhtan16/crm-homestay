"use client";
import Link from "./NavigationProgress";
import { ArrowUpRight, Coffee, Leaf, Sun, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { photo } from "../data/content";
export default function StayStory() {
  return (
    <section
      className="stay-story page-container"
      aria-labelledby="stay-story-title"
    >
      <div className="story-art">
        <div className="story-orbit" aria-hidden="true" />
        <figure className="story-forest">
          <img
            src={photo("photo-1441974231531-c6227db76b6e", 1000)}
            width="1000"
            height="1300"
            loading="lazy"
            alt="Ánh nắng xuyên qua những thân cây trong rừng"
          />
          <figcaption>LESS SCREEN. MORE GREEN.</figcaption>
        </figure>
        <figure className="story-postcard">
          <img
            src={photo("photo-1510798831971-661eb04b3739", 500)}
            width="500"
            height="420"
            loading="lazy"
            alt="Một căn nhà nhỏ ngập trong ánh sáng"
          />
          <figcaption>
            Wish you were here. <HeartMark />
          </figcaption>
        </figure>
        <div className="story-stamp">
          <Sun size={23} />
          <span>
            CHẠM VÀO
            <br />
            MỘT NGÀY CHẬM
          </span>
        </div>
        <span className="story-coordinate">
          11°56′ N · 108°27′ E / CẢM HỨNG CAO NGUYÊN
        </span>
      </div>
      <div className="story-editorial">
        <span className="story-kicker">
          <Sparkles size={15} /> MỘT CHÚT NGOÀI KỊCH BẢN
        </span>
        <h2 id="stay-story-title">
          Ít lịch trình.
          <br />
          <span>
            Nhiều <em>khoảnh khắc.</em>
          </span>
        </h2>
        <p>
          Đổi tiếng thông báo lấy tiếng lá. Đổi một ngày kín lịch lấy buổi chiều
          chẳng cần làm gì. Có những chuyến đi đẹp hơn khi bạn để trống một
          chút.
        </p>
        <div className="story-chips">
          <span>
            <Leaf size={17} /> Chạm mảng xanh
          </span>
          <span>
            <Coffee size={17} /> Nhâm nhi thật chậm
          </span>
          <span>
            <Sun size={17} /> Gom chút nắng
          </span>
        </div>
        <div className="story-footer">
          <Button asChild>
            <Link href="/gioi-thieu">
              Gặp MyStay <ArrowUpRight size={19} />
            </Link>
          </Button>
          <span>
            Một căn nhà nhỏ.
            <br />
            Một phiên bản nhẹ hơn của bạn.
          </span>
        </div>
        <div className="story-note">
          <span>GHI CHÚ CHO NGÀY NGHỈ</span>
          <p>“Không làm gì” cũng là một kế hoạch hay.</p>
        </div>
      </div>
    </section>
  );
}
function HeartMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}
