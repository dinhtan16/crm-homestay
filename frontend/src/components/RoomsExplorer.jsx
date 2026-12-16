"use client";
import { useState, useEffect } from "react";
import Link from "./NavigationProgress";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  Map,
  Heart,
  X,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { rooms, destinations, money } from "../data/content";
import DateField from "../DateField";
import { localDay, nextDay, countNights } from "../lib/booking";
import {
  parseRoomSearch,
  roomSearchParams,
  filterRooms,
} from "../lib/room-search";
import { useFavorites } from "./SiteShell";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { CustomSelect } from "./ui/select";
import { Card, Badge } from "./ui/card";
import GuestPicker from "./GuestPicker";
import StableRegion from "./StableRegion";
import RoomCard from "./RoomCard";
import LocationMap from "./LocationMap";
export default function RoomsExplorer({ initial }) {
  const [today, setToday] = useState("");
  useEffect(() => setToday(localDay()), []);
  const [state, setState] = useState(initial);
  const [mapArea, setMapArea] = useState(
    initial.area === "all" ? "Đà Lạt" : initial.area,
  );
  const [showFilters, setShowFilters] = useState(false);
  const { saved } = useFavorites();
  useEffect(() => {
    const pop = () =>
      setState(
        parseRoomSearch(
          Object.fromEntries(new URLSearchParams(location.search)),
        ),
      );
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);
  const update = (patch) => {
    setState((old) => {
      const next = { ...old, page: 1, ...patch };
      const q = roomSearchParams(next).toString();
      window.history.replaceState(null, "", q ? `/phong?${q}` : "/phong");
      return next;
    });
  };
  const filtered = filterRooms(rooms, state, saved);
  const pages = Math.max(1, Math.ceil(filtered.length / 6));
  const page = Math.min(state.page, pages);
  const visible = filtered.slice((page - 1) * 6, page * 6);
  const renderFilters = (mode) => (
    <>
      <div className="filter-panel-title">
        <h2>Lọc theo ý bạn</h2>
        <Button
          variant="ghost"
          onClick={() => {
            const reset = parseRoomSearch({});
            setState(reset);
            window.history.replaceState(null, "", "/phong");
          }}
        >
          Đặt lại
        </Button>
      </div>
      <CustomSelect
        id={`room-type-${mode}`}
        label="Kiểu không gian"
        value={state.type}
        onValueChange={(type) => update({ type })}
        options={[
          { value: "all", label: "Mọi kiểu nhà" },
          "Cabin",
          "Nhà gỗ",
          "Studio",
          "Villa",
        ]}
      />
      <CustomSelect
        id={`room-budget-${mode}`}
        label="Ngân sách mỗi đêm"
        value={String(state.budget)}
        onValueChange={(budget) => update({ budget: Number(budget) })}
        options={[
          { value: "0", label: "Tất cả mức giá" },
          { value: "1200000", label: "Đến 1.200.000₫" },
          { value: "1500000", label: "Đến 1.500.000₫" },
          { value: "2000000", label: "Đến 2.000.000₫" },
          { value: "3500000", label: "Đến 3.500.000₫" },
        ]}
      />
      <div className="filter-group">
        <h3>Điều khiến bạn thoải mái</h3>
        <div className="amenity-filters">
          {[
            "Wi-Fi",
            "Bếp riêng",
            "Ban công",
            "Bãi đỗ xe",
            "Vườn",
            "Bồn tắm",
          ].map((a) => (
            <Button
              key={a}
              variant={state.amenities.includes(a) ? "default" : "outline"}
              aria-pressed={state.amenities.includes(a)}
              onClick={() =>
                update({
                  amenities: state.amenities.includes(a)
                    ? state.amenities.filter((x) => x !== a)
                    : [...state.amenities, a],
                })
              }
            >
              {a}
            </Button>
          ))}
        </div>
      </div>
      <Button
        variant={state.saved ? "default" : "outline"}
        onClick={() => update({ saved: !state.saved })}
        aria-pressed={state.saved}
      >
        <Heart size={17} /> Chỉ xem nhà đã lưu
      </Button>
      <p className="muted">
        Tất cả phòng và giá là dữ liệu mẫu. Bộ lọc chưa kiểm tra phòng trống
        theo ngày.
      </p>
    </>
  );
  return (
    <>
      <Card className="explorer-search">
        <div className="search-keyword">
          <Search size={19} />
          <Input
            aria-label="Tìm phòng theo tên hoặc điểm đến"
            placeholder="Tìm tên căn nhà, điểm đến…"
            value={state.q}
            onChange={(e) => update({ q: e.target.value })}
          />
        </div>
        <CustomSelect
          id="room-destination"
          label="Điểm đến"
          value={state.area}
          onValueChange={(area) => {
            update({ area });
            if (area !== "all") setMapArea(area);
          }}
          options={[
            { value: "all", label: "Tất cả điểm đến" },
            ...Object.keys(destinations),
          ]}
        />
        <GuestPicker
          value={String(state.guests)}
          onChange={(guests) => update({ guests: Number(guests) })}
        />
        <Button
          variant="outline"
          className="filter-toggle"
          aria-expanded={showFilters}
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal size={18} /> Bộ lọc
        </Button>
      </Card>
      <Card className="listing-dates">
        <div>
          <strong>Bạn muốn nghỉ khi nào?</strong>
          <p>Chọn ngày để tính giá tham khảo ở trang chi tiết.</p>
        </div>
        <DateField
          label="Nhận phòng"
          value={state.arrival}
          min={today}
          onChange={(arrival) =>
            update({
              arrival,
              departure:
                state.departure && state.departure > arrival
                  ? state.departure
                  : "",
            })
          }
        />
        <DateField
          label="Trả phòng"
          value={state.departure}
          min={
            state.arrival ? nextDay(state.arrival) : today ? nextDay(today) : ""
          }
          onChange={(departure) => update({ departure })}
        />
        {(state.arrival || state.departure) && (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Xóa ngày đã chọn"
            onClick={() => update({ arrival: "", departure: "" })}
          >
            <X size={17} />
          </Button>
        )}
      </Card>
      {state.arrival &&
        state.departure &&
        (state.arrival < today ||
          countNights(state.arrival, state.departure) < 1 ||
          countNights(state.arrival, state.departure) > 30) && (
          <p className="field-error" role="alert">
            Chọn kỳ nghỉ từ 1 đến 30 đêm, bắt đầu từ hôm nay. Ngày trả cần sau
            ngày nhận.
          </p>
        )}
      {state.arrival && state.departure && (
        <div className="trip-summary">
          <Badge>
            {state.arrival.split("-").reverse().join("/")} →{" "}
            {state.departure.split("-").reverse().join("/")}
          </Badge>
          <span>
            Ngày được chuyển vào bảng tính giá khi xem phòng. Chưa kiểm tra tồn
            phòng.
          </span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Xóa ngày lưu trú"
            onClick={() => update({ arrival: "", departure: "" })}
          >
            <X size={16} />
          </Button>
        </div>
      )}
      <Dialog open={showFilters} onOpenChange={setShowFilters}>
        <DialogContent className="filters-sheet">
          <DialogTitle>Bộ lọc của bạn</DialogTitle>
          <DialogDescription>
            Chọn những điều khiến chuyến nghỉ vừa vặn hơn.
          </DialogDescription>
          <div className="room-filter-panel">{renderFilters("mobile")}</div>
          <Button className="full-width" onClick={() => setShowFilters(false)}>
            Xem {filtered.length} căn nhà
          </Button>
        </DialogContent>
      </Dialog>
      <div className="explorer-layout">
        <aside className="room-filter-panel">{renderFilters("desktop")}</aside>
        <section
          className="room-results stable-results"
          aria-label="Kết quả tìm phòng"
        >
          <div className="results-toolbar">
            <p aria-live="polite">
              <strong>{filtered.length}</strong> chốn dừng chân
            </p>
            <CustomSelect
              label="Sắp xếp"
              id="room-sort"
              value={state.sort}
              onValueChange={(sort) => update({ sort })}
              options={[
                { value: "recommended", label: "Gợi ý của MyStay" },
                { value: "price-asc", label: "Giá thấp đến cao" },
                { value: "price-desc", label: "Giá cao đến thấp" },
                { value: "capacity", label: "Sức chứa lớn nhất" },
              ]}
            />
            <div className="view-switch">
              <Button
                variant={state.view === "grid" ? "default" : "outline"}
                size="icon"
                aria-label="Xem dạng lưới"
                aria-pressed={state.view === "grid"}
                onClick={() => update({ view: "grid" })}
              >
                <LayoutGrid size={18} />
              </Button>
              <Button
                variant={state.view === "map" ? "default" : "outline"}
                size="icon"
                aria-label="Xem bản đồ"
                aria-pressed={state.view === "map"}
                onClick={() => update({ view: "map" })}
              >
                <Map size={18} />
              </Button>
            </div>
          </div>
          <StableRegion>
            {!filtered.length ? (
              <Card className="empty-state">
                <Search size={30} />
                <h3>Chưa tìm thấy căn nhà phù hợp</h3>
                <p>Thử giảm số khách, đổi mức giá hoặc bỏ bớt tiện nghi.</p>
                <Button
                  onClick={() => {
                    const reset = parseRoomSearch({});
                    setState(reset);
                    window.history.replaceState(null, "", "/phong");
                  }}
                >
                  Xóa bộ lọc
                </Button>
              </Card>
            ) : state.view === "map" ? (
              <div className="map-results">
                <CustomSelect
                  label="Khu vực trên bản đồ"
                  id="map-area"
                  value={mapArea}
                  onValueChange={setMapArea}
                  options={Object.keys(destinations)}
                />
                <LocationMap area={mapArea} compact />
                <div className="map-room-list">
                  {filtered
                    .filter((r) => r.area === mapArea)
                    .map((r) => (
                      <Link
                        key={r.id}
                        className="map-room"
                        href={`/phong/${r.slug}?${roomSearchParams(state)}`}
                      >
                        <img
                          src={r.image}
                          alt={r.name}
                          width="100"
                          height="80"
                        />
                        <span>
                          <strong>{r.name}</strong>
                          <small>
                            {r.guests} khách · {money(r.price)} / đêm
                          </small>
                        </span>
                        <ArrowRight size={18} />
                      </Link>
                    ))}
                  {!filtered.some((r) => r.area === mapArea) && (
                    <p className="muted">
                      Không có kết quả ở khu vực này. Chọn khu vực khác hoặc đổi
                      bộ lọc.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <>
                <div className="room-grid result-reveal">
                  {visible.map((room) => (
                    <RoomCard
                      key={room.id}
                      room={room}
                      trip={
                        state.arrival ? roomSearchParams(state).toString() : ""
                      }
                    />
                  ))}
                </div>
                <div className="pagination">
                  <Button
                    variant="outline"
                    disabled={page <= 1}
                    onClick={() => update({ page: page - 1 })}
                  >
                    <ArrowLeft size={16} /> Trước
                  </Button>
                  <span>
                    Trang {page} / {pages}
                  </span>
                  <Button
                    variant="outline"
                    disabled={page >= pages}
                    onClick={() => update({ page: page + 1 })}
                  >
                    Sau <ArrowRight size={16} />
                  </Button>
                </div>
              </>
            )}
          </StableRegion>
        </section>
      </div>
    </>
  );
}
