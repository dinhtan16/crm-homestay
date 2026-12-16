"use client";
import {
  Children,
  useCallback,
  useEffect,
  useState,
  useRef,
  createContext,
  useContext,
} from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "./button";
import { cn } from "../../lib/utils";
type Embla = ReturnType<typeof useEmblaCarousel>;
const CarouselContext = createContext<{
  ref: Embla[0];
  api: Embla[1];
  selected: number;
  snaps: number[];
  prev: boolean;
  next: boolean;
  instant: boolean;
} | null>(null);
export function Carousel({
  children,
  label = "Bộ sưu tập",
  className,
  startIndex = 0,
  onSlideChange,
  setApi,
  ...props
}: React.ComponentProps<"section"> & {
  label?: string;
  startIndex?: number;
  onSlideChange?: (index: number) => void;
  setApi?: (api: NonNullable<Embla[1]>) => void;
}) {
  const initialIndex = useRef(startIndex);
  const [instant, setInstant] = useState(false);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setInstant(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  const [ref, api] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    startIndex: initialIndex.current,
    skipSnaps: false,
    watchFocus: true,
    duration: 20,
  });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);
  const [prev, setPrev] = useState(false);
  const [next, setNext] = useState(false);
  const sync = useCallback(() => {
    if (!api) return;
    setSelected(api.selectedScrollSnap());
    setSnaps(api.scrollSnapList());
    setPrev(api.canScrollPrev());
    setNext(api.canScrollNext());
    onSlideChange?.(api.selectedScrollSnap());
  }, [api, onSlideChange]);
  useEffect(() => {
    if (!api) return;
    setApi?.(api);
    sync();
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api, sync, setApi]);
  return (
    <CarouselContext.Provider
      value={{ ref, api, selected, snaps, prev, next, instant }}
    >
      <section
        className={cn("ui-carousel", className)}
        role="region"
        aria-roledescription="băng chuyền"
        aria-label={label}
        onKeyDown={(event) => {
          if (
            event.target instanceof Element &&
            event.target.closest("input,textarea,select")
          )
            return;
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            api?.scrollPrev(instant);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            api?.scrollNext(instant);
          }
        }}
        {...props}
      >
        {children}
      </section>
    </CarouselContext.Provider>
  );
}
export function CarouselContent({
  children,
  className,
}: React.ComponentProps<"div">) {
  const { ref } = useContext(CarouselContext)!;
  const count = Children.count(children);
  return (
    <div ref={ref} className="carousel-viewport">
      <div className={cn("carousel-track", className)}>
        {Children.map(children, (child, i) => (
          <div
            className="carousel-slide"
            role="group"
            aria-roledescription="trang chiếu"
            aria-label={`${i + 1} / ${count}`}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
export function CarouselControls() {
  const { api, selected, snaps, prev, next, instant } =
    useContext(CarouselContext)!;
  return (
    <div className="carousel-controls">
      <span className="carousel-counter" aria-live="polite">
        {String(selected + 1).padStart(2, "0")}{" "}
        <span>/ {String(Math.max(1, snaps.length)).padStart(2, "0")}</span>
      </span>
      <div className="carousel-dots">
        {snaps.map((_, i) => (
          <Button
            key={i}
            variant="ghost"
            className="carousel-dot"
            aria-label={`Đến nhóm ảnh ${i + 1}`}
            aria-pressed={selected === i}
            onClick={() => api?.scrollTo(i, instant)}
          >
            <span />
          </Button>
        ))}
      </div>
      <div className="carousel-arrows">
        <Button
          variant="outline"
          size="icon"
          disabled={!prev}
          aria-label="Xem trước"
          onClick={() => api?.scrollPrev(instant)}
        >
          <ArrowLeft size={18} />
        </Button>
        <Button
          variant="outline"
          size="icon"
          disabled={!next}
          aria-label="Xem tiếp"
          onClick={() => api?.scrollNext(instant)}
        >
          <ArrowRight size={18} />
        </Button>
      </div>
    </div>
  );
}
