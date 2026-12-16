import { MapPin } from "lucide-react";
import { locationName } from "../data/content";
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
