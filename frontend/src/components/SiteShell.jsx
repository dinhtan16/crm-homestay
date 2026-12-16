"use client";
import { createContext, useContext, useEffect, useState, useRef } from "react";
import Link from "./NavigationProgress";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { Glass } from "glisse";
import { ArrowUpRight, Heart, Menu, X, ArrowUp } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
const FavoritesContext = createContext(null);
export function useFavorites() {
  return useContext(FavoritesContext);
}
export default function SiteShell({ children }) {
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
  const [menu, setMenu] = useState(false);
  const [saved, setSaved] = useState([]);
  const lenis = useRef(null);
  useEffect(() => {
    try {
      const value = JSON.parse(
        localStorage.getItem("mystay-favorites") ||
          localStorage.getItem("raus-favorites") ||
          "[]",
      );
      if (Array.isArray(value)) setSaved(value.filter(Number.isInteger));
    } catch {}
    const sync = (e) => {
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
  const toggle = (id) => {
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
    ["/phong", "Chọn phòng"],
    ["/gioi-thieu", "Về MyStay"],
    ["/tin-tuc", "Tin tức & cảm hứng"],
  ];
  return (
    <FavoritesContext.Provider value={{ saved, toggle }}>
      <a href="#main-content" className="skip-link">
        Đến nội dung chính
      </a>
      <header className="site-header">
        <Glass
          className="header-glass"
          variant="clear"
          interactive={false}
          data-theme="light"
          data-glisse-refraction={flatGlass ? "off" : "on"}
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
              aria-label={`Đã lưu ${saved.length} căn nhà`}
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
                <Menu />
              </Button>
            </DialogTrigger>
            <DialogContent className="mobile-menu-sheet">
              <DialogTitle>Đi một chút cùng MyStay.</DialogTitle>
              <DialogDescription>
                Chọn một chốn nghỉ, tìm một câu chuyện mới.
              </DialogDescription>
              <nav aria-label="Điều hướng mobile">
                {links.map(([href, label], i) => (
                  <Link
                    key={href}
                    href={href}
                    aria-current={
                      pathname.startsWith(href) ? "page" : undefined
                    }
                    onClick={() => setMenu(false)}
                  >
                    <span>0{i + 1}</span>
                    {label}
                    <ArrowUpRight size={22} />
                  </Link>
                ))}
              </nav>
              <div className="mobile-menu-note">
                <span>LESS RUSH. MORE US.</span>
                <p>
                  Ở đâu cũng được,
                  <br />
                  miễn là thấy mình nhẹ hơn.
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </Glass>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-invitation">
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
                Tìm chốn của bạn <ArrowUpRight size={21} />
              </Link>
            </Button>
          </div>
          <div className="footer-top">
            <div>
              <Link href="/" className="logo">
                MyStay<span>®</span>
              </Link>
              <p>Ở chậm lại. Gần nhau hơn.</p>
              <p className="muted">
                Những chốn nghỉ nhỏ, cho những ngày thật rộng.
              </p>
              <div className="footer-color-notes" aria-hidden="true">
                <span>go slow</span>
                <span>stay curious</span>
                <span>feel good</span>
              </div>
            </div>
            <div>
              <strong>Khám phá</strong>
              <Link href="/phong">Tất cả phòng</Link>
              <Link href="/phong?yeu-thich=1">Nhà đã lưu</Link>
              <Link href="/tin-tuc">Tin tức & cảm hứng</Link>
            </div>
            <div>
              <strong>MyStay</strong>
              <Link href="/gioi-thieu">Câu chuyện của chúng mình</Link>
              <Link href="/gioi-thieu#faq">Câu hỏi thường gặp</Link>
              <Link href="/gioi-thieu#lien-he">Kết nối với MyStay</Link>
            </div>
            <div>
              <strong>Điểm đến</strong>
              {["Đà Lạt", "Bảo Lộc", "Măng Đen"].map((area) => (
                <Link
                  key={area}
                  href={`/phong?diem-den=${encodeURIComponent(area)}`}
                >
                  {area} <ArrowUpRight size={13} />
                </Link>
              ))}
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
