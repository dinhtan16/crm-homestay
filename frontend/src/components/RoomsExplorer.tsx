"use client";
import { useState, useEffect } from "react";
import Link from "./NavigationProgress";
import {
  Search,
  SlidersHorizontal,
  Check,
  Users,
  BedDouble,
  LayoutGrid,
  Map,
  Heart,
  X,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { rooms, roomTypes, money } from "../data/content";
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
type Search = ReturnType<typeof parseRoomSearch>;
function searchFields({ q, guests, arrival, departure }: Search) {
  return { q, guests, arrival, departure };
}
export default function RoomsExplorer({ initial }: { initial: Search }) {
  const [today, setToday] = useState("");
  useEffect(() => setToday(localDay()), []);
  const [state, setState] = useState(initial);

  const [draft, setDraft] = useState(() => searchFields(initial));
  const editSearch = (patch: Partial<typeof draft>) => {
    setSearchError("");
    setDraft((current) => ({ ...current, ...patch }));
  };
  const [searchError, setSearchError] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const { saved } = useFavorites();
  useEffect(() => {
    const pop = () => {
      const restored = parseRoomSearch(
        Object.fromEntries(new URLSearchParams(location.search)),
      );
      setState(restored);
      setDraft(searchFields(restored));
      setSearchError("");
    };
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);
  const update = (patch: Partial<Search>) => {
    const next = { ...state, page: 1, ...patch };
    const q = roomSearchParams(next).toString();
    window.history.replaceState(null, "", q ? `/phong?${q}` : "/phong");
    setState(next);
  };
  const filtered = filterRooms(rooms, state, saved);
  const pages = Math.max(1, Math.ceil(filtered.length / 6));
  const page = Math.min(state.page, pages);
  const visible = filtered.slice((page - 1) * 6, page * 6);
  const renderFilters = (mode: "mobile" | "desktop") => (
    <>
      <div className="filter-panel-title">
        <h2>
          <SlidersHorizontal size={17} /> Bộ lọc
        </h2>
        <Button
          variant="ghost"
          onClick={() => {
            const reset = parseRoomSearch({});
            setState(reset);
            setDraft(searchFields(reset));
            setSearchError("");
            window.history.replaceState(null, "", "/phong");
          }}
        >
          Đặt lại
        </Button>
      </div>
      <CustomSelect
        id={`room-type-${mode}`}
        label="Loại phòng"
        value={state.type}
        onValueChange={(type) => update({ type })}
        options={[{ value: "all", label: "Tất cả loại phòng" }, ...roomTypes]}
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
        <h3>Tiện nghi</h3>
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
              <Check size={15} aria-hidden="true" /> {a}
            </Button>
          ))}
        </div>
      </div>
      <Button
        variant={state.saved ? "default" : "outline"}
        onClick={() => update({ saved: !state.saved })}
        aria-pressed={state.saved}
      >
        <Heart size={17} /> Phòng đã lưu
      </Button>
      <p className="muted">Tình trạng phòng trống được kiểm tra khi đặt.</p>
    </>
  );
  return (
    <>
      <form
        className="ui-card explorer-search"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          const nights = countNights(draft.arrival, draft.departure);
          if (
            (draft.arrival || draft.departure) &&
            (!draft.arrival ||
              !draft.departure ||
              draft.arrival < today ||
              nights < 1 ||
              nights > 30)
          ) {
            setSearchError(
              "Chọn đủ ngày nhận và trả phòng từ 1 đến 30 đêm, bắt đầu từ hôm nay.",
            );
            return;
          }
          setSearchError("");
          update(draft);
        }}
      >
        <label className="field-stack room-keyword">
          <span className="date-label">Tìm phòng</span>
          <div className="search-keyword">
            <Search size={19} />
            <Input
              aria-label="Tìm phòng theo tên hoặc loại phòng"
              placeholder="Tìm phòng đôi, studio…"
              value={draft.q}
              onChange={(e) => editSearch({ q: e.target.value })}
            />
          </div>
        </label>

        <GuestPicker
          label="Số khách"
          value={String(draft.guests)}
          onChange={(guests) => editSearch({ guests: Number(guests) })}
        />
        <Button
          variant="outline"
          className="filter-toggle"
          aria-expanded={showFilters}
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal size={18} /> Bộ lọc
        </Button>
        <div className="stay-dates">
          <DateField
            label="Nhận phòng"
            value={draft.arrival}
            min={today}
            onChange={(arrival) =>
              editSearch({
                arrival,
                departure:
                  draft.departure && draft.departure > arrival
                    ? draft.departure
                    : "",
              })
            }
          />
          <DateField
            label="Trả phòng"
            value={draft.departure}
            min={
              draft.arrival
                ? nextDay(draft.arrival)
                : today
                  ? nextDay(today)
                  : ""
            }
            onChange={(departure) => editSearch({ departure })}
          />
          {(draft.arrival || draft.departure) && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Xóa ngày đã chọn"
              onClick={() => editSearch({ arrival: "", departure: "" })}
            >
              <X size={17} />
            </Button>
          )}
        </div>
        <Button type="submit" className="apply-search">
          <Search size={18} /> Tìm
        </Button>
      </form>
      {searchError && (
        <p className="field-error" role="alert">
          {searchError}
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
            onClick={() => {
              editSearch({ arrival: "", departure: "" });
              update({ arrival: "", departure: "" });
            }}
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
            Xem {filtered.length} phòng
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
              <strong>{filtered.length}</strong> phòng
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
          <StableRegion page={page}>
            {!filtered.length ? (
              <Card className="empty-state">
                <Search size={30} />
                <h3>Chưa tìm thấy phòng phù hợp</h3>
                <p>Thử giảm số khách, đổi mức giá hoặc bỏ bớt tiện nghi.</p>
                <Button
                  onClick={() => {
                    const reset = parseRoomSearch({});
                    setState(reset);
                    setDraft(searchFields(reset));
                    setSearchError("");
                    window.history.replaceState(null, "", "/phong");
                  }}
                >
                  Xóa bộ lọc
                </Button>
              </Card>
            ) : state.view === "map" ? (
              <div className="map-results">
                <LocationMap compact />
                <div className="map-room-list">
                  {filtered.map((r) => (
                    <Link
                      key={r.id}
                      className="map-room"
                      href={`/phong/${r.slug}?${roomSearchParams(state)}`}
                    >
                      <img src={r.image} alt="" width="120" height="100" />
                      <span>
                        <strong>{r.name}</strong>
                        <small>
                          <Users size={14} />
                          {r.guests} khách <BedDouble size={15} />
                          {r.bedrooms} phòng ngủ
                        </small>
                        <span className="map-price">
                          <b>{money(r.price)}</b> / đêm
                        </span>
                      </span>
                      <ArrowRight size={18} />
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="room-grid result-reveal">
                  {visible.map((room) => (
                    <RoomCard
                      key={room.id}
                      room={room}
                      trip={roomSearchParams(state).toString()}
                    />
                  ))}
                </div>
                <div className="pagination" aria-live="polite">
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
