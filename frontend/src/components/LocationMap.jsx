import { MapPin, Navigation } from "lucide-react";
import { destinations } from "../data/content";
import { Button } from "./ui/button";
export default function LocationMap({ area = "Đà Lạt", compact = false }) {
  const { lat, lng, description } =
    destinations[area] || destinations["Đà Lạt"];
  const bbox = [lng - 0.035, lat - 0.023, lng + 0.035, lat + 0.023].join(",");
  return (
    <section className={`location-map ${compact ? "compact-map" : ""}`}>
      <div className="map-heading">
        <div>
          <span className="eyebrow">MỘT CHÚT ĐỊNH HƯỚNG</span>
          <h3>
            <MapPin size={21} />
            {area}
          </h3>
          <p>{description}</p>
        </div>
        <Button asChild variant="outline">
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(area + ", Việt Nam")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Navigation size={16} /> Chỉ đường đến khu vực
          </a>
        </Button>
      </div>
      <iframe
        key={area}
        title={`Bản đồ khu vực ${area}, không phải vị trí chính xác căn nhà`}
        src={`https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat}%2C${lng}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        allowFullScreen
      />
      <p className="map-disclaimer">
        Bản đồ tham khảo trung tâm {area}, chưa phải vị trí căn nhà. Dữ liệu bản
        đồ © OpenStreetMap contributors.{" "}
        <a
          href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=13/${lat}/${lng}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Mở bản đồ lớn ↗
        </a>
      </p>
    </section>
  );
}
