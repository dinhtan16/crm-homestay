"use client";
import { useEffect, useState } from "react";
import {
  Heart,
  Share2,
  Images,
  Check,
  Trash2,
  Download,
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
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Carousel, CarouselContent, CarouselControls } from "./ui/carousel";
import DateField from "../DateField";
import GuestPicker from "./GuestPicker";
import { useFavorites } from "./SiteShell";
import { money } from "../data/content";
import { localDay, nextDay, countNights, validatePlan } from "../lib/booking";
import { parseRoomSearch } from "../lib/room-search";
export function RoomGallery({ room }) {
  const [galleryApi, setGalleryApi] = useState(null);
  const { saved, toggle } = useFavorites();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [share, setShare] = useState("");
  const [url, setUrl] = useState("");
  const shareRoom = async () => {
    const link = `${location.origin}/phong/${room.slug}`;
    try {
      await navigator.clipboard.writeText(link);
      setShare("Đã sao chép liên kết.");
    } catch {
      setUrl(link);
      setShare("Sao chép liên kết bên dưới để chia sẻ.");
    }
  };
  return (
    <>
      <div className="detail-actions">
        <Button variant="outline" onClick={shareRoom}>
          <Share2 size={17} /> Chia sẻ
        </Button>
        <Button
          variant="outline"
          onClick={() => toggle(room.id)}
          aria-pressed={saved.includes(room.id)}
        >
          <Heart
            size={17}
            fill={saved.includes(room.id) ? "currentColor" : "none"}
          />
          {saved.includes(room.id) ? "Đã lưu" : "Lưu căn nhà"}
        </Button>
      </div>
      <p className="share-toast" role="status" data-visible={Boolean(share)}>
        {share}
      </p>
      {url && (
        <Input
          aria-label="Liên kết chia sẻ"
          value={url}
          readOnly
          onFocus={(e) => e.target.select()}
        />
      )}
      <div className="room-gallery">
        {room.gallery.map((image, i) => (
          <Button
            key={`${image}-${i}`}
            variant="ghost"
            className={`gallery-cell gallery-${i}`}
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
            aria-label={`Mở ảnh ${i + 1} của ${room.name}`}
          >
            <img
              src={image}
              alt={
                i === 0
                  ? room.name
                  : i === 1
                    ? "Khung cảnh thiên nhiên minh họa"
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
          onClick={() => setOpen(true)}
        >
          <Images size={17} /> Xem bộ ảnh
        </Button>
      </div>
      <p className="gallery-caption">
        Ảnh minh họa phong cách lưu trú; chưa phải bộ ảnh xác thực của một cơ
        sở.
      </p>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gallery-dialog">
          <DialogTitle>
            {room.name} · {index + 1}/{room.gallery.length}
          </DialogTitle>
          <DialogDescription>
            Hình ảnh minh họa cảm hứng cho không gian và cảnh quan.
          </DialogDescription>
          <Carousel
            label={`Bộ ảnh ${room.name}`}
            className="gallery-carousel"
            startIndex={index}
            setApi={setGalleryApi}
            onSlideChange={setIndex}
          >
            <CarouselContent>
              {room.gallery.map((image, i) => (
                <img
                  key={i}
                  className="gallery-large"
                  src={image}
                  alt={`Ảnh minh họa ${i + 1} — ${room.name}`}
                />
              ))}
            </CarouselContent>
            <CarouselControls />
          </Carousel>
          <div className="gallery-thumbs">
            {room.gallery.map((img, i) => (
              <Button
                variant={index === i ? "default" : "outline"}
                key={i}
                onClick={() => {
                  setIndex(i);
                  galleryApi?.scrollTo(
                    i,
                    matchMedia("(prefers-reduced-motion: reduce)").matches,
                  );
                }}
                aria-label={`Xem ảnh ${i + 1}`}
                aria-pressed={index === i}
              >
                <img src={img} width="90" height="65" alt={`Ảnh ${i + 1}`} />
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
const icons = {
  "Wi-Fi": Wifi,
  "Bếp riêng": CookingPot,
  "Ban công": Coffee,
  "Bãi đỗ xe": Car,
  Vườn: Flower2,
  "Bồn tắm": Bath,
};
export function RoomAmenities({ room }) {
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
export function BookingPlanner({ room }) {
  const key = `mystay-plan-${room.slug}`;
  const [today, setToday] = useState("");
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    setToday(localDay());
    let draft = null;
    try {
      draft = JSON.parse(localStorage.getItem(key) || "null");
    } catch {}
    const trip = parseRoomSearch(
      Object.fromEntries(new URLSearchParams(location.search)),
    );
    if (draft && typeof draft === "object") {
      if (typeof draft.name === "string") setName(draft.name);
      if (typeof draft.notes === "string") setNotes(draft.notes);
      setSaved(true);
    }
    if (trip.arrival) {
      setArrival(trip.arrival);
      setDeparture(trip.departure);
      setGuests(String(trip.guests));
    } else if (draft && !validatePlan(draft, room.guests)) {
      setArrival(draft.arrival);
      setDeparture(draft.departure);
      setGuests(String(draft.guests));
    }
  }, [key, room.guests]);
  const changeArrival = (value) => {
    setArrival(value);
    if (value && departure && departure <= value) setDeparture(nextDay(value));
    setError("");
  };
  const nights = countNights(arrival, departure);
  const validation =
    arrival && departure
      ? validatePlan({ arrival, departure, guests }, room.guests, today)
      : "";
  const plan = () => ({
    room: room.name,
    slug: room.slug,
    arrival,
    departure,
    guests: Number(guests),
    name: name.trim(),
    notes: notes.trim(),
    nights,
    estimatedTotal: room.price * nights,
    savedAt: new Date().toISOString(),
    status: "local-draft",
  });
  const check = () => {
    const message = validatePlan(
      { arrival, departure, guests },
      room.guests,
      today,
    );
    setError(message);
    return !message;
  };
  const save = (e) => {
    e.preventDefault();
    if (!check()) return;
    try {
      localStorage.setItem(key, JSON.stringify(plan()));
      setSaved(true);
      setStatus(
        "Đã lưu dự định trên trình duyệt này. Chưa gửi đến chủ nhà hoặc giữ phòng.",
      );
    } catch {
      setStatus(
        "Trình duyệt không cho phép lưu. Bạn vẫn có thể tải dự định về.",
      );
    }
  };
  const download = () => {
    if (!check()) return;
    const p = plan();
    const text = `DỰ ĐỊNH NGHỈ DƯỠNG MYSTAY — KHÔNG PHẢI XÁC NHẬN ĐẶT PHÒNG\n\n${p.room}\nNhận phòng: ${arrival}\nTrả phòng: ${departure}\nSố khách: ${guests}\nSố đêm: ${nights}\nƯớc tính tiền phòng: ${money(p.estimatedTotal)} (giá mẫu, chưa gồm thuế/phụ phí)\nNgười lên kế hoạch: ${p.name || "Chưa nhập"}\nGhi chú: ${p.notes || "Không"}\n\nChưa kiểm tra phòng trống, chưa thanh toán, chưa gửi yêu cầu.\n`;
    const objectUrl = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = objectUrl;
    a.download = `mystay-${room.slug}.txt`;
    a.click();
    URL.revokeObjectURL(objectUrl);
    setStatus("Đã tải bản dự định. Đây chưa phải xác nhận đặt phòng.");
  };
  return (
    <Card className="booking-planner" id="len-ke-hoach">
      <span className="eyebrow">LÊN KẾ HOẠCH MỘT NGÀY CHẬM</span>
      <p className="planner-price">
        <strong>{money(room.price)}</strong>
        <span>/ đêm</span>
      </p>
      <Badge>Giá tham khảo · Dữ liệu mẫu</Badge>
      <form onSubmit={save}>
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
          value={guests}
          onChange={(value) => {
            setGuests(value);
            setError("");
          }}
        />
        <p className="capacity-note">
          Sức chứa căn nhà: tối đa {room.guests} khách.
        </p>
        <label className="field-stack">
          Tên của bạn (không bắt buộc)
          <Input
            autoComplete="name"
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Để lưu cùng dự định"
          />
        </label>
        <label className="field-stack">
          Ghi chú cho chuyến đi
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
        <Button type="submit" className="full-width">
          <Check size={18} />
          {saved ? "Cập nhật dự định" : "Lưu dự định trên máy"}
        </Button>
        <Button variant="outline" className="full-width" onClick={download}>
          <Download size={17} /> Tải dự định (.txt)
        </Button>
        <Button
          variant="ghost"
          className="full-width draft-delete"
          disabled={!saved}
          onClick={() => {
            try {
              localStorage.removeItem(key);
              setSaved(false);
              setStatus("Đã xóa dự định đã lưu.");
            } catch {
              setStatus("Không thể xóa dữ liệu trong trình duyệt.");
            }
          }}
        >
          <Trash2 size={16} /> Xóa bản đã lưu
        </Button>
        <p className="planner-notice">
          Chưa kiểm tra phòng trống hoặc gửi yêu cầu. Dự định chỉ lưu trên thiết
          bị này; MyStay chưa thu tiền hay xác nhận đặt phòng.
        </p>
        <p role="status" className="status-note">
          {status}
        </p>
      </form>
    </Card>
  );
}
