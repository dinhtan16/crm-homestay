import { MapPin, Navigation } from "lucide-react";
import { locationName } from "../data/content";
import { Button } from "./ui/button";
export default function LocationMap({ area = locationName, compact = false }) {
  return (
    <section className={`location-map ${compact ? "compact-map" : ""}`}>
      <div className="map-heading">
        <div>
          {!compact && <span className="eyebrow">VỊ TRÍ HOMESTAY</span>}
          <h3>
            <MapPin size={21} />
            {area}
          </h3>
          <p>
            {compact
              ? "Bản đồ khu vực, chưa phải địa chỉ chính xác của MyStay."
              : "Vui lòng xác nhận địa chỉ cụ thể với MyStay trước khi đến."}
          </p>
        </div>
        <Button asChild variant="outline">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(area + ", Việt Nam")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Navigation size={16} />{" "}
            {compact ? "Mở Google Maps" : "Xem khu vực"}
          </a>
        </Button>
      </div>
      <iframe
        key={area}
        title={`Bản đồ khu vực ${area}`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(area + ", Việt Nam")}&z=12&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer"
        allowFullScreen
      />
      {!compact && (
        <p className="map-disclaimer">
          Bản đồ chỉ hiển thị khu vực Chơn Thành, không đánh dấu địa chỉ
          homestay.
        </p>
      )}
    </section>
  );
}
