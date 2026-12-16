"use client";
import Link from "./NavigationProgress";
import { ArrowUpRight, Heart, MapPin, BedDouble, Users } from "lucide-react";
import { useFavorites } from "./SiteShell";
import { Button } from "./ui/button";
import { Badge } from "./ui/card";
import { money } from "../data/content";
export default function RoomCard({ room, trip = "" }) {
  const { saved, toggle } = useFavorites();
  return (
    <article className="room-card">
      <div className="card-photo">
        <Link
          href={`/phong/${room.slug}${trip ? `?${trip}` : ""}`}
          className="photo-button"
          aria-label={`Xem ${room.name}`}
        >
          <img
            src={room.image}
            alt={`${room.name} tại ${room.area}`}
            width="700"
            height="520"
            loading="lazy"
          />
        </Link>
        <Badge className="tag">{room.type}</Badge>
        <Button
          variant="outline"
          size="icon"
          className="heart"
          aria-label={`${saved.includes(room.id) ? "Bỏ lưu" : "Lưu"} ${room.name}`}
          aria-pressed={saved.includes(room.id)}
          onClick={() => toggle(room.id)}
        >
          <Heart
            size={18}
            fill={saved.includes(room.id) ? "currentColor" : "none"}
          />
        </Button>
      </div>
      <div className="card-meta">
        <span>
          <MapPin size={14} />
          {room.area}
        </span>
        <span>
          <Users size={14} /> {room.guests} khách · <BedDouble size={14} />{" "}
          {room.bedrooms} PN
        </span>
      </div>
      <Link
        href={`/phong/${room.slug}${trip ? `?${trip}` : ""}`}
        className="card-title"
      >
        {room.name}
        <ArrowUpRight size={22} />
      </Link>
      <div className="room-amenities">
        {room.amenities.slice(0, 3).map((x) => (
          <span key={x}>{x}</span>
        ))}
      </div>
      <p className="price">
        Từ <strong>{money(room.price)}</strong> / đêm{" "}
        <span className="sample-price">· Giá mẫu</span>
      </p>
    </article>
  );
}
