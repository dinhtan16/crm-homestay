"use client";
import type { Room } from "../data/content";
import Link from "./NavigationProgress";
import { ArrowUpRight, Heart, MapPin, BedDouble, Users } from "lucide-react";
import { useFavorites } from "./SiteShell";
import { Button } from "./ui/button";

import { money } from "../data/content";
export default function RoomCard({
  room,
  trip = "",
}: {
  room: Room;
  trip?: string;
}) {
  const { saved, toggle } = useFavorites();
  const liked = saved.includes(room.id);
  return (
    <article className="room-card">
      <Link
        className="room-preview"
        href={`/phong/${room.slug}${trip ? `?${trip}` : ""}`}
        aria-label={`Xem ${room.name}`}
      >
        <div className="card-photo">
          <img
            src={room.image}
            alt={`${room.name} tại ${room.area}`}
            width="700"
            height="520"
            loading="lazy"
          />
          <span className="room-locality">
            <MapPin size={14} />
            Chơn Thành
          </span>
        </div>
        <div className="room-preview-body">
          <h3>{room.name}</h3>
          <div className="room-capacity">
            <span>
              <Users size={16} />
              {room.guests} khách
            </span>
            <span>
              <BedDouble size={17} />
              {room.bedrooms} phòng ngủ
            </span>
          </div>
          <div className="room-perks">
            {room.amenities.slice(0, 3).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="room-rate">
            <div>
              <small>Giá mẫu từ</small>
              <strong>{money(room.price)}</strong> / đêm
            </div>
            <ArrowUpRight size={19} aria-hidden="true" />
          </div>
        </div>
      </Link>
      <Button
        variant="outline"
        size="icon"
        className="heart"
        aria-label={`${liked ? "Bỏ lưu" : "Lưu"} ${room.name}`}
        aria-pressed={liked}
        onClick={() => toggle(room.id)}
      >
        <Heart size={18} fill={liked ? "currentColor" : "none"} />
      </Button>
    </article>
  );
}
