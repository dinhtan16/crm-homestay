"use client";
import { useState, useEffect, useTransition } from "react";
import Link from "./components/NavigationProgress";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ArrowRight, LoaderCircle } from "lucide-react";
import StayStory from "./components/StayStory";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
} from "./components/ui/carousel";
import DateField from "./DateField";
import GuestPicker from "./components/GuestPicker";
import RoomCard from "./components/RoomCard";
import ArticleCard from "./components/ArticleCard";
import { Button } from "./components/ui/button";
import { rooms, articles, photo } from "./data/content";
import { localDay, nextDay, countNights } from "./lib/booking";
export default function Homestay() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [today, setToday] = useState("");
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [notice, setNotice] = useState("");
  useEffect(() => setToday(localDay()), []);
  const changeArrival = (value) => {
    setArrival(value);
    if (value && departure && departure <= value) setDeparture(nextDay(value));
    setNotice("");
  };
  const search = (e) => {
    e.preventDefault();
    if ((arrival && !departure) || (!arrival && departure)) {
      setNotice("Chọn đủ ngày nhận và trả phòng, hoặc để trống cả hai.");
      return;
    }
    if (
      arrival &&
      (arrival < today ||
        countNights(arrival, departure) < 1 ||
        countNights(arrival, departure) > 30)
    ) {
      setNotice("Chọn kỳ nghỉ từ 1 đến 30 đêm, bắt đầu từ hôm nay.");
      return;
    }
    const q = new URLSearchParams({ khach: guests });
    if (arrival) {
      q.set("nhan", arrival);
      q.set("tra", departure);
    }
    startTransition(() => router.push(`/phong?${q}`));
  };
  return (
    <main id="main-content">
      <section className="hero">
        <img
          data-glisse-backdrop
          crossOrigin="anonymous"
          src={photo("photo-1449158743715-0a90ebb6d2d8", 2200)}
          width="2200"
          height="1467"
          fetchPriority="high"
          alt="Căn nhà nhỏ giữa thiên nhiên xanh mát"
        />
        <div className="shade" />
        <div className="hero-copy">
          <span className="eyebrow">ĐI XA MỘT CHÚT. GẦN MÌNH HƠN.</span>
          <h1>
            Ngoài kia có một
            <br />
            chốn dành cho bạn.
          </h1>
          <p>
            Rời nhịp phố quen. Về một căn nhà nhỏ.
            <br />
            Và để thiên nhiên làm phần còn lại.
          </p>
          <Button asChild variant="ghost" className="light-link">
            <Link href="/phong">
              Tìm chốn bình yên của bạn <ArrowUpRight size={20} />
            </Link>
          </Button>
        </div>
        <div className="hero-note">
          Những căn nhà nhỏ.
          <br />
          Những ngày thật rộng.
        </div>
        <span className="vertical-note">
          A LITTLE CLOSER TO NATURE — MYSTAY, VIETNAM
        </span>
      </section>
      <form className="search home-search" onSubmit={search}>
        <DateField
          label="Ngày nhận phòng"
          value={arrival}
          min={today}
          onChange={changeArrival}
        />
        <DateField
          label="Ngày trả phòng"
          value={departure}
          min={arrival ? nextDay(arrival) : today ? nextDay(today) : ""}
          onChange={setDeparture}
        />
        <GuestPicker value={guests} onChange={setGuests} />
        <Button
          type="submit"
          className="primary"
          disabled={pending}
          aria-busy={pending}
        >
          <span>{pending ? "Đang tìm…" : "Tìm nhà"}</span>
          {pending ? (
            <LoaderCircle size={20} className="spin" />
          ) : (
            <ArrowUpRight size={20} />
          )}
        </Button>
      </form>
      <p className="home-search-notice field-error" role="alert">
        {notice}
      </p>
      <section className="intro" id="story">
        <span className="eyebrow">ÍT HƠN, NHƯNG ĐỦ ĐẦY HƠN.</span>
        <h2>
          Đôi khi, điều bạn cần chỉ là
          <br />
          một khoảng trời <em>thật yên.</em>
        </h2>
        <p>
          Một tách cà phê chậm. Tiếng lá ngoài hiên. Một buổi sáng không báo
          thức.
          <br />
          MyStay tìm những căn nhà giữa thiên nhiên, để bạn tìm lại nhịp của
          mình.
        </p>
        <Button asChild variant="ghost">
          <Link href="/gioi-thieu">
            Câu chuyện của MyStay <ArrowRight size={18} />
          </Link>
        </Button>
        <div className="tiny-flower">✳</div>
      </section>
      <section className="stays" id="stays">
        <div className="section-top">
          <div>
            <span className="eyebrow">NHỮNG NƠI CHÚNG MÌNH YÊU</span>
            <h2>
              Chọn một chốn dừng chân<span className="dot">.</span>
            </h2>
          </div>
          <Link href="/phong">
            Xem tất cả phòng <ArrowUpRight size={18} />
          </Link>
        </div>
        <Carousel label="Những căn nhà dành cho bạn" className="rooms-carousel">
          <CarouselContent>
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </CarouselContent>
          <CarouselControls />
        </Carousel>
      </section>
      <StayStory />
      <section className="page-container section-space">
        <div className="section-top">
          <div>
            <span className="eyebrow">MANG MỘT CHÚT CẢM HỨNG LÊN ĐƯỜNG</span>
            <h2>Nhật ký ngoài kia.</h2>
          </div>
          <Link href="/tin-tuc">
            Đọc thêm <ArrowUpRight size={18} />
          </Link>
        </div>
        <Carousel label="Nhật ký và cảm hứng du lịch" className="news-carousel">
          <CarouselContent>
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </CarouselContent>
          <CarouselControls />
        </Carousel>
      </section>
      <section className="closing">
        <span className="eyebrow">HẸN BẠN Ở NGOÀI KIA</span>
        <h2>
          Tắt thông báo.
          <br />
          <em>Bật những ngày bình yên.</em>
        </h2>
        <Button asChild className="primary">
          <Link href="/phong">
            Tìm căn nhà của bạn <ArrowUpRight size={18} />
          </Link>
        </Button>
      </section>
    </main>
  );
}
