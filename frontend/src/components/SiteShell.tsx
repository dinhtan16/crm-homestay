"use client";
import { createContext, useContext, useEffect, useState, useRef } from "react";
import Link from "./NavigationProgress";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { Glass } from "glisse";
import {
  ArrowUpRight,
  Heart,
  Menu,
  Sun,
  House,
  BedDouble,
  BookOpen,
  Newspaper,
  ChevronRight,
  MapPin,
  ArrowUp,
} from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
const FavoritesContext = createContext<{
  saved: number[];
  toggle: (id: number) => void;
} | null>(null);
export function useFavorites() {
  const value = useContext(FavoritesContext);
  if (!value) throw new Error("Missing FavoritesContext");
  return value;
}
export default function SiteShell({ children }: React.PropsWithChildren) {
  const [desktop, setDesktop] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const mobile = matchMedia("(max-width: 800px)");
    const sync = () => {
      setDesktop(!mobile.matches);
      if (!mobile.matches) setMenu(false);
    };
    sync();
    mobile.addEventListener("change", sync);
    return () => mobile.removeEventListener("change", sync);
  }, []);
  const [flatGlass, setFlatGlass] = useState(false);
  useEffect(() => {
    const preference = matchMedia(
      "(prefers-reduced-transparency: reduce), (prefers-contrast: more)",
    );
    const sync = () => setFlatGlass(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = headerRef.current;
    if (desktop || menu || !header) return;

    let idleTimer: number | undefined;
    const reveal = () => {
      window.clearTimeout(idleTimer);
      idleTimer = undefined;
      header.removeAttribute("data-scrolling");
    };
    const onScroll = () => {
      if (window.scrollY <= 0) return reveal();
      if (idleTimer === undefined) header.setAttribute("data-scrolling", "");
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(reveal, 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      reveal();
    };
  }, [desktop, menu, pathname]);

  useEffect(() => {
    if (!desktop) return;
    const header = headerRef.current!;
    const surfaces =
      "main img, main video, .hero, .about-hero, .card-photo, .site-footer, .footer-invitation";
    let observer: IntersectionObserver;
    let frame = 0;
    function watchHeader() {
      observer?.disconnect();
      const bounds = header.getBoundingClientRect();
      const middle = Math.round(bounds.top + bounds.height / 2);
      const visible = new Map();
      // Only react when a surface crosses the narrow strip behind the text.
      observer = new IntersectionObserver(
        (entries, source) => {
          if (source !== observer) return;
          for (const entry of entries) {
            if (entry.isIntersecting)
              visible.set(entry.target, entry.intersectionRect);
            else visible.delete(entry.target);
          }
          // Count overlapping images and their wrappers only once.
          let covered = 0;
          for (let i = 0; i < 9; i++) {
            const x = bounds.left + (bounds.width * (i + 0.5)) / 9;
            let dark = false;
            for (const [element, rect] of visible) {
              if (x < rect.left || x > rect.right) continue;
              if (element.classList.contains("footer-invitation")) {
                dark = false;
                break;
              }
              dark = true;
            }
            if (dark) covered++;
          }
          const tone =
            covered >= (header.dataset.tone === "light" ? 4 : 5)
              ? "light"
              : "primary";
          if (header.dataset.tone !== tone) header.dataset.tone = tone;
        },
        {
          rootMargin: `-${middle}px 0px ${middle + 1 - document.documentElement.clientHeight}px 0px`,
        },
      );
      document
        .querySelectorAll(surfaces)
        .forEach((element) => observer.observe(element));
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(watchHeader);
    }
    // Pagination and filters replace images without changing the pathname.
    const changes = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of [...record.addedNodes, ...record.removedNodes]) {
          if (
            node instanceof Element &&
            (node.matches("img,video") || node.querySelector("img,video"))
          ) {
            schedule();
            return;
          }
        }
      }
    });
    if (header.parentElement)
      changes.observe(header.parentElement, { childList: true, subtree: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(header);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      changes.disconnect();
      observer?.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [pathname, desktop]);
  const [saved, setSaved] = useState<number[]>([]);
  const lenis = useRef<Lenis | null>(null);
  useEffect(() => {
    try {
      const value = JSON.parse(
        localStorage.getItem("mystay-favorites") ||
          localStorage.getItem("raus-favorites") ||
          "[]",
      );
      if (Array.isArray(value)) setSaved(value.filter(Number.isInteger));
    } catch {}
    const sync = (e: StorageEvent) => {
      if (e.key === "mystay-favorites") {
        try {
          const value = JSON.parse(e.newValue || "[]");
          setSaved(Array.isArray(value) ? value.filter(Number.isInteger) : []);
        } catch {}
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const toggle = (id: number) => {
    setSaved((old) => {
      const next = old.includes(id)
        ? old.filter((x) => x !== id)
        : [...old, id];
      try {
        localStorage.setItem("mystay-favorites", JSON.stringify(next));
      } catch {}
      return next;
    });
  };
  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    const setup = () => {
      lenis.current?.destroy();
      lenis.current = pref.matches
        ? null
        : new Lenis({
            autoRaf: true,
            anchors: { offset: -110 },
            duration: 1.05,
            smoothWheel: true,
          });
    };
    setup();
    pref.addEventListener("change", setup);
    return () => {
      pref.removeEventListener("change", setup);
      lenis.current?.destroy();
    };
  }, [pathname]);
  useEffect(() => {
    setMenu(false);
  }, [pathname]);
  const links = [
    ["/phong", "Chọn phòng", BedDouble],
    ["/gioi-thieu", "Về MyStay", BookOpen],
    ["/tin-tuc", "Góc MyStay", Newspaper],
  ] as const;
  const mobileLinks = [["/", "Trang chủ", House], ...links] as const;
  const HeaderSurface = desktop ? Glass : "div";
  return (
    <FavoritesContext.Provider value={{ saved, toggle }}>
      <a href="#main-content" className="skip-link">
        Đến nội dung chính
      </a>
      <header ref={headerRef} className="site-header" data-tone="primary">
        <HeaderSurface
          className={desktop ? "header-glass" : "header-plain"}
          {...(desktop
            ? {
                variant: "clear" as const,
                interactive: false,
                "data-theme": "light",
                "data-glisse-refraction": flatGlass ? "off" : "on",
              }
            : {})}
        >
          <Link href="/" className="logo" aria-label="MyStay — Trang chủ">
            MyStay<span>®</span>
          </Link>
          <nav
            id="main-navigation"
            aria-label="Điều hướng chính"
            className="desktop-navigation"
          >
            {links.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname.startsWith(href) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Button asChild variant="ghost" className="saved">
            <Link
              href="/phong?yeu-thich=1"
              aria-label={`Đã lưu ${saved.length} phòng`}
            >
              <Heart size={18} />
              <span>
                Đã lưu <span className="saved-count">({saved.length})</span>
              </span>
            </Link>
          </Button>
          <Dialog open={menu} onOpenChange={setMenu}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="mobile-menu"
                aria-label="Mở menu"
              >
                <Menu size={21} />
              </Button>
            </DialogTrigger>
            <DialogContent className="mobile-menu-sheet">
              <DialogTitle>
                MyStay<sup>®</sup>
              </DialogTitle>
              <DialogDescription>
                <MapPin size={15} /> Chơn Thành, Bình Phước
              </DialogDescription>
              <nav aria-label="Điều hướng mobile">
                {mobileLinks.map(([href, label, Icon]) => (
                  <Link
                    key={href}
                    href={href}
                    aria-current={
                      (
                        href === "/"
                          ? pathname === "/"
                          : pathname.startsWith(href)
                      )
                        ? "page"
                        : undefined
                    }
                    onClick={() => setMenu(false)}
                  >
                    <Icon size={21} strokeWidth={1.75} />
                    {label}
                    <ChevronRight size={17} />
                  </Link>
                ))}
              </nav>
              <Link
                className="menu-saved"
                href="/phong?yeu-thich=1"
                onClick={() => setMenu(false)}
              >
                <Heart size={20} />
                Phòng đã lưu <span>{saved.length}</span>
              </Link>
              <div className="menu-art" aria-hidden="true" />
              <Link
                className="menu-contact"
                href="/gioi-thieu#lien-he"
                onClick={() => setMenu(false)}
              >
                Liên hệ MyStay <ArrowUpRight size={18} />
              </Link>
            </DialogContent>
          </Dialog>
        </HeaderSurface>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-invitation">
            <Sun className="footer-sun" aria-hidden="true" strokeWidth={1.25} />
            <div>
              <span className="eyebrow">MỘT NGÀY KHÁC ĐANG CHỜ</span>
              <h2>
                Để cuối tuần này
                <br />
                <em>có một màu khác.</em>
              </h2>
            </div>
            <Button asChild>
              <Link href="/phong">
                Xem phòng <ArrowUpRight size={21} />
              </Link>
            </Button>
          </div>
          <div className="footer-top">
            <div>
              <Link href="/" className="logo">
                MyStay<span>®</span>
              </Link>
              <p>Ở chậm lại. Gần nhau hơn.</p>
              <p className="muted">Homestay tại Chơn Thành, Bình Phước.</p>
              <div className="footer-color-notes" aria-hidden="true">
                <span>go slow</span>
                <span>stay curious</span>
                <span>feel good</span>
              </div>
            </div>
            <div>
              <strong>Khám phá</strong>
              <Link href="/phong">Tất cả phòng</Link>
              <Link href="/phong?yeu-thich=1">Phòng đã lưu</Link>
              <Link href="/tin-tuc">Góc MyStay</Link>
            </div>
            <div>
              <strong>MyStay</strong>
              <Link href="/gioi-thieu">Câu chuyện của chúng mình</Link>
              <Link href="/gioi-thieu#faq">Câu hỏi thường gặp</Link>
              <Link href="/gioi-thieu#lien-he">Kết nối với MyStay</Link>
            </div>
            <div>
              <strong>Địa điểm</strong>
              <Link href="/phong?xem=map">
                Chơn Thành, Bình Phước <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} MyStay · Bản trải nghiệm, dữ liệu
              mẫu.
            </span>
            <Button
              variant="ghost"
              onClick={() => {
                if (lenis.current) lenis.current.scrollTo(0);
                else window.scrollTo({ top: 0 });
              }}
            >
              Về đầu trang <ArrowUp size={16} />
            </Button>
          </div>
        </div>
      </footer>
    </FavoritesContext.Provider>
  );
}
