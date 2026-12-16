import test from "node:test";
import assert from "node:assert/strict";
import { rooms } from "../src/data/content.js";
import {
  countNights,
  isDate,
  nextDay,
  validatePlan,
} from "../src/lib/booking.js";
import {
  parseRoomSearch,
  roomSearchParams,
  filterRooms,
} from "../src/lib/room-search.js";

test("calendar rejects nonexistent dates and supports leap/year boundaries", () => {
  assert.equal(isDate("2026-02-30"), false);
  assert.equal(isDate("2028-02-29"), true);
  assert.equal(nextDay("2026-12-31"), "2027-01-01");
  assert.equal(nextDay("2028-02-28"), "2028-02-29");
  assert.equal(countNights("2027-01-01", "2027-01-04"), 3);
});

test("plans reject past dates, zero nights, long stays and excess capacity", () => {
  const plan = { arrival: "2027-01-01", departure: "2027-01-04", guests: 2 };
  const check = (patch) => validatePlan({ ...plan, ...patch }, 2, "2026-12-16");
  assert.equal(check({}), "");
  assert.match(check({ guests: 3 }), /2 khách/);
  assert.match(check({ guests: 1.5 }), /2 khách/);
  assert.match(check({ departure: plan.arrival }), /sau ngày/);
  assert.match(
    check({ arrival: "2026-12-01", departure: "2026-12-02" }),
    /quá khứ/,
  );
  assert.match(check({ departure: "2027-02-02" }), /30 đêm/);
});

test("room filters combine capacity, price, amenities, favorites and accent-free search", () => {
  const base = parseRoomSearch({});
  assert.equal(filterRooms(rooms, { ...base, guests: 4 }).length, 3);
  assert.equal(
    filterRooms(rooms, { ...base, q: "Chon Thanh" }).length,
    rooms.length,
  );
  assert.equal(filterRooms(rooms, { ...base, budget: 1200000 }).length, 2);
  assert.equal(
    filterRooms(rooms, { ...base, amenities: ["Bồn tắm"] })[0].slug,
    "nha-tren-doi-tra",
  );
  assert.equal(filterRooms(rooms, { ...base, saved: true }, [2])[0].id, 2);
  assert.equal(filterRooms(rooms, { ...base, guests: 20 }).length, 0);
  const sorted = filterRooms(rooms, { ...base, sort: "price-asc" });
  assert(sorted.every((room, i) => !i || room.price >= sorted[i - 1].price));
});

test("URL state round-trips and malformed query values fall back safely", () => {
  const state = {
    ...parseRoomSearch({}),
    q: "nhà",
    area: "Chơn Thành, Bình Phước",
    amenities: ["Wi-Fi", "Ban công"],
    page: 2,
    guests: 2,
    arrival: "2027-01-01",
    departure: "2027-01-03",
  };
  assert.deepEqual(
    parseRoomSearch(Object.fromEntries(roomSearchParams(state))),
    state,
  );
  const bad = parseRoomSearch({
    khach: "-1",
    trang: "oops",
    gia: "Infinity",
    "diem-den": "<script>",
    nhan: "2026-02-30",
    tra: "2026-03-01",
  });
  assert.equal(bad.guests, 1);
  assert.equal(bad.page, 1);
  assert.equal(bad.budget, 0);
  assert.equal(bad.area, "all");
  assert.equal(bad.arrival, "");
});
