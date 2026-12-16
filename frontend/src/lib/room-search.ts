import { locationName, roomTypes } from "../data/content.ts";
import { isDate, countNights, normalize } from "./booking.ts";
type Query = Record<string, string | string[] | undefined>;
const one = (value: Query[string]) => (Array.isArray(value) ? value[0] : value);
export function parseRoomSearch(params: Query = {}) {
  const get = (key: string) => String(one(params[key]) || "");
  const integer = (key: string, min: number, max: number, fallback: number) => {
    const n = Number(get(key));
    return Number.isInteger(n) && n >= min && n <= max ? n : fallback;
  };
  const area = get("diem-den");
  const type = get("loai");
  const sort = get("sap-xep");
  const arrival = isDate(get("nhan")) ? get("nhan") : "";
  const departure = isDate(get("tra")) ? get("tra") : "";
  return {
    q: get("q").slice(0, 100),
    area: area === locationName ? area : "all",
    type: roomTypes.includes(type) ? type : "all",
    guests: integer("khach", 1, 20, 1),
    budget: integer("gia", 0, 10000000, 0),
    amenities: get("tien-nghi")
      .split(",")
      .filter((x) =>
        [
          "Wi-Fi",
          "Bếp riêng",
          "Ban công",
          "Bãi đỗ xe",
          "Vườn",
          "Bồn tắm",
        ].includes(x),
      ),
    saved: get("yeu-thich") === "1",
    sort: ["price-asc", "price-desc", "capacity"].includes(sort)
      ? sort
      : "recommended",
    page: integer("trang", 1, 1000, 1),
    view: get("xem") === "map" ? "map" : "grid",
    arrival:
      arrival &&
      countNights(arrival, departure) > 0 &&
      countNights(arrival, departure) <= 30
        ? arrival
        : "",
    departure:
      arrival &&
      countNights(arrival, departure) > 0 &&
      countNights(arrival, departure) <= 30
        ? departure
        : "",
  };
}
export type RoomSearch = ReturnType<typeof parseRoomSearch>;
export function roomSearchParams(state: RoomSearch) {
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.area !== "all") p.set("diem-den", state.area);
  if (state.type !== "all") p.set("loai", state.type);
  if (state.guests > 1) p.set("khach", String(state.guests));
  if (state.budget) p.set("gia", String(state.budget));
  if (state.amenities.length) p.set("tien-nghi", state.amenities.join(","));
  if (state.saved) p.set("yeu-thich", "1");
  if (state.sort !== "recommended") p.set("sap-xep", state.sort);
  if (state.page > 1) p.set("trang", String(state.page));
  if (state.view === "map") p.set("xem", "map");
  if (state.arrival && state.departure) {
    p.set("nhan", state.arrival);
    p.set("tra", state.departure);
  }
  return p;
}
export function filterRooms(
  rooms: import("../data/content").Room[],
  state: RoomSearch,
  saved: number[] = [],
) {
  const query = normalize(state.q);
  const result = rooms.filter(
    (r) =>
      (!query || normalize(`${r.name} ${r.area} ${r.type}`).includes(query)) &&
      (state.area === "all" || r.area === state.area) &&
      (state.type === "all" || r.type === state.type) &&
      r.guests >= state.guests &&
      (!state.budget || r.price <= state.budget) &&
      state.amenities.every((a) => r.amenities.includes(a)) &&
      (!state.saved || saved.includes(r.id)),
  );
  if (state.sort === "price-asc") result.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") result.sort((a, b) => b.price - a.price);
  if (state.sort === "capacity") result.sort((a, b) => b.guests - a.guests);
  return result;
}
