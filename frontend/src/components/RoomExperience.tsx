"use client";
import type { Room } from "../data/content";
import { useEffect, useRef, useState } from "react";
import {
  Heart,
  Share2,
  Facebook,
  Link2,
  Images,
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  CalendarCheck,
  BedDouble,
  Users,
  Bath,
  Wifi,
  Coffee,
  Car,
  Flower2,
  CookingPot,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, Badge } from "./ui/card";
import { Input, Textarea } from "./ui/input";
import { Popover, PopoverTrigger, PopoverContent } from "./ui/popover";
import DateField from "../DateField";
import GuestPicker from "./GuestPicker";
import { useFavorites } from "./SiteShell";
import { money } from "../data/content";
import { localDay, nextDay, countNights, validatePlan } from "../lib/booking";
import { parseRoomSearch } from "../lib/room-search";
export function RoomGallery({ room }: { room: Room }) {
  const viewer = useRef<HTMLDivElement | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const touchStart = useRef<number | null>(null);
  const { saved, toggle } = useFavorites();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [shareUrl, setShareUrl] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  function showImage(event: React.MouseEvent<HTMLElement>, i: number) {
    trigger.current = event.currentTarget;
    setIndex(i);
    setOpen(true);
  }
  function closeViewer() {
    setOpen(false);
  }
  function move(step: number) {
    setIndex((i) => (i + step + room.gallery.length) % room.gallery.length);
  }
  useEffect(() => {
    if (!open) return;
    const element = viewer.current;
    element?.focus({ preventScroll: true });
    return () => {
      trigger.current?.focus({ preventScroll: true });
    };
  }, [open]);
  return (
    <>
      <div className="detail-actions">
        <Popover
          open={Boolean(shareUrl)}
          onOpenChange={(visible) => {
            setShareUrl(visible ? `${location.origin}/phong/${room.slug}` : "");
            setCopyStatus("");
          }}
        >
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Share2 size={17} /> <span>Chia sẻ</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="room-share"
            aria-label="Chia sẻ phòng"
            align="end"
          >
            <Button asChild variant="ghost">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShareUrl("")}
              >
                <Facebook size={18} /> Chia sẻ lên Facebook
              </a>
            </Button>
            <Button
              variant="ghost"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(shareUrl);
                  setCopyStatus("copied");
                } catch {
                  setCopyStatus("manual");
                }
              }}
            >
              {copyStatus === "copied" ? (
                <Check size={18} />
              ) : (
                <Link2 size={18} />
              )}
              <span role="status">
                {copyStatus === "copied"
                  ? "Đã sao chép liên kết"
                  : "Sao chép liên kết"}
              </span>
            </Button>
            {copyStatus === "manual" && (
              <Input
                autoFocus
                readOnly
                aria-label="Chọn và sao chép liên kết phòng"
                value={shareUrl}
                onFocus={(e) => e.target.select()}
              />
            )}
          </PopoverContent>
        </Popover>
        <Button
          variant="outline"
          onClick={() => toggle(room.id)}
          aria-pressed={saved.includes(room.id)}
        >
          <Heart
            size={17}
            fill={saved.includes(room.id) ? "currentColor" : "none"}
          />
          <span>{saved.includes(room.id) ? "Đã lưu" : "Lưu phòng"}</span>
        </Button>
        <Button
          className="booking-shortcut"
          onClick={() =>
            document.getElementById("len-ke-hoach")?.scrollIntoView({
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
              block: "start",
            })
          }
        >
          <CalendarCheck size={18} /> Đặt phòng
        </Button>
      </div>
      <div className="room-gallery">
        {room.gallery.map((image, i) => (
          <Button
            key={`${image}-${i}`}
            variant="ghost"
            className={`gallery-cell gallery-${i}`}
            onClick={(event) => showImage(event, i)}
            aria-label={`Mở ảnh ${i + 1} của ${room.name}`}
          >
            <img
              src={image}
              alt={
                i === 0
                  ? room.name
                  : i === 1
                    ? "Không gian sinh hoạt minh họa"
                    : "Không gian nghỉ dưỡng minh họa"
              }
              width="1200"
              height="800"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </Button>
        ))}
        <Button
          variant="outline"
          className="gallery-open"
          onClick={(event) => showImage(event, 0)}
        >
          <Images size={17} /> Xem bộ ảnh
        </Button>
      </div>
      <p className="gallery-caption">
        Ảnh minh họa phong cách lưu trú; chưa phải bộ ảnh xác thực của một cơ
        sở.
      </p>
      <section
        ref={viewer}
        hidden={!open}
        tabIndex={-1}
        className="room-fullscreen"
        aria-label={`Bộ ảnh ${room.name}`}
        data-lenis-prevent=""
        onKeyDown={(event) => {
          if (event.key === "Escape") closeViewer();
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        onTouchStart={(event) => {
          touchStart.current =
            event.touches.length === 1 ? event.touches[0].clientX : null;
        }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const dx = event.changedTouches[0].clientX - touchStart.current;
          touchStart.current = null;
          if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
        }}
      >
        {open && (
          <>
            <img
              src={room.gallery[index]}
              alt={`${room.name} — ảnh ${index + 1}`}
            />
            <span aria-live="polite">
              {index + 1} / {room.gallery.length}
            </span>
            <button
              type="button"
              aria-label="Đóng bộ ảnh"
              onClick={closeViewer}
            >
              <X />
            </button>
            <button
              type="button"
              aria-label="Ảnh trước"
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              aria-label="Ảnh tiếp theo"
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
          </>
        )}
      </section>
    </>
  );
}
const icons: Record<string, typeof Users> = {
  "Wi-Fi": Wifi,
  "Bếp riêng": CookingPot,
  "Ban công": Coffee,
  "Bãi đỗ xe": Car,
  Vườn: Flower2,
  "Bồn tắm": Bath,
};
export function RoomAmenities({ room }: { room: Room }) {
  return (
    <>
      <div className="room-facts">
        <Badge>
          <Users size={16} />
          {room.guests} khách tối đa
        </Badge>
        <Badge>
          <BedDouble size={16} />
          {room.bedrooms} phòng ngủ
        </Badge>
        <Badge>
          <Bath size={16} />
          Phòng tắm riêng
        </Badge>
      </div>
      <div className="amenity-grid">
        {room.amenities.map((a) => {
          const Icon = icons[a];
          return (
            <div key={a}>
              <Icon size={21} />
              <span>{a}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}
export function BookingPlanner({ room }: { room: Room }) {
  const planner = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const section = planner.current;
    if (!section) return;
    const detail = section.closest(".room-detail");
    if (!detail) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        detail.toggleAttribute("data-booking-visible", entry.isIntersecting),
      { rootMargin: "-96px 0px 0px" },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      detail.removeAttribute("data-booking-visible");
    };
  }, []);
  const [today, setToday] = useState("");
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [phone, setPhone] = useState("");
  const [booking, setBooking] = useState<{ id: string; total: number } | null>(
    null,
  );
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    setToday(localDay());
    const trip = parseRoomSearch(
      Object.fromEntries(new URLSearchParams(location.search)),
    );
    setArrival(trip.arrival);
    setDeparture(trip.departure);
    setGuests(String(Math.min(room.guests, trip.guests)));
  }, [room.slug, room.guests]);
  const changeArrival = (value: string) => {
    setArrival(value);
    if (value && departure && departure <= value) setDeparture(nextDay(value));
    setError("");
  };
  const nights = countNights(arrival, departure);
  const validation =
    arrival && departure
      ? validatePlan({ arrival, departure, guests }, room.guests, today)
      : "";
  async function book(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const message = validatePlan(
      { arrival, departure, guests },
      room.guests,
      today,
    );
    setError(message);
    if (message) return;
    setSending(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: room.slug,
          arrival,
          departure,
          guests: Number(guests),
          name,
          phone,
          notes,
        }),
      });
      const result = await response.json();
      if (response.status === 201 && result.id) setBooking(result);
      else setError(result.error || "Chưa thể đặt phòng. Vui lòng thử lại.");
    } catch {
      setError("Không nhận được phản hồi. Vui lòng kiểm tra kết nối.");
    } finally {
      setSending(false);
    }
  }
  if (booking)
    return (
      <Card ref={planner} className="booking-planner" role="status">
        <h3>Đã nhận đơn đặt phòng</h3>
        <p>
          {room.name} · {guests} khách
        </p>
        <p>
          {arrival} → {departure}
        </p>
        <p>Tạm tính {money(booking.total)}</p>
        <p style={{ overflowWrap: "anywhere" }}>Mã đơn {booking.id}</p>
        <strong>Chờ xác nhận · Chưa thanh toán</strong>
      </Card>
    );
  return (
    <Card ref={planner} className="booking-planner" id="len-ke-hoach">
      <span className="eyebrow">ĐẶT PHÒNG</span>
      <p className="planner-price">
        <strong>{money(room.price)}</strong>
        <span>/ đêm</span>
      </p>
      <Badge>Giá tham khảo · Dữ liệu mẫu</Badge>
      <form onSubmit={book} inert={sending} aria-busy={sending}>
        <div className="dates">
          <DateField
            label="Nhận phòng"
            min={today}
            value={arrival}
            onChange={changeArrival}
          />
          <DateField
            label="Trả phòng"
            min={arrival ? nextDay(arrival) : today ? nextDay(today) : ""}
            value={departure}
            onChange={setDeparture}
          />
        </div>
        <GuestPicker
          label="Số khách"
          max={room.guests}
          value={guests}
          onChange={(value) => {
            setGuests(value);
            setError("");
          }}
        />
        <p className="capacity-note">
          Sức chứa phòng: tối đa {room.guests} khách.
        </p>
        <label className="field-stack">
          Họ và tên
          <Input
            autoComplete="name"
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Nhập họ và tên"
          />
        </label>
        <label className="field-stack">
          Số điện thoại
          <Input
            required
            type="tel"
            autoComplete="tel"
            maxLength={24}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Nhập số điện thoại"
          />
        </label>
        <label className="field-stack">
          Ghi chú (không bắt buộc)
          <Textarea
            maxLength={1000}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ví dụ: cần chỗ đỗ xe, đi cùng gia đình…"
          />
        </label>
        <p className="planner-error field-error" role="alert">
          {error || validation}
        </p>
        <dl className="price-breakdown" data-ready={nights > 0 && !validation}>
          <div>
            <dt>
              {nights > 0 && !validation
                ? `${money(room.price)} × ${nights} đêm`
                : "Tiền phòng theo số đêm"}
            </dt>
            <dd>
              {nights > 0 && !validation ? money(room.price * nights) : "—"}
            </dd>
          </div>
          <div>
            <dt>Thuế & phụ phí</dt>
            <dd>Chưa xác định</dd>
          </div>
          <div className="price-total">
            <dt>Tạm tính tiền phòng</dt>
            <dd>
              {nights > 0 && !validation ? money(room.price * nights) : "—"}
            </dd>
          </div>
        </dl>
        <Button type="submit" className="full-width" disabled={sending}>
          <CalendarCheck size={18} />
          {sending ? "Đang đặt phòng…" : "Đặt phòng"}
        </Button>
      </form>
    </Card>
  );
}
