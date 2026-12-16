"use client";
import { useEffect, useLayoutEffect, useRef } from "react";

// Animate measured content height so filters and pagination move the page smoothly.
export default function StableRegion({
  children,
  page,
  className = "",
}: {
  children: React.ReactNode;
  page: number;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const previousPage = useRef(page);
  const scrolling = useRef(false);
  useLayoutEffect(() => {
    if (previousPage.current === page) return;
    previousPage.current = page;
    const frame = outer.current;
    if (!frame) return;
    const top = frame.getBoundingClientRect().top;
    const offset = 110;
    if (top >= offset) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Keep the previous page's space until the viewport reaches the new cards.
    scrolling.current = true;
    frame.focus({ preventScroll: true });
    window.scrollBy({
      top: top - offset,
      behavior: reduced ? "instant" : "smooth",
    });
    const finish = () => {
      scrolling.current = false;
      if (inner.current)
        frame.style.height =
          inner.current.getBoundingClientRect().height + "px";
      window.removeEventListener("scrollend", finish);
      clearTimeout(timeout);
    };
    const timeout = setTimeout(finish, reduced ? 0 : 1200);
    window.addEventListener("scrollend", finish);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("scrollend", finish);
      scrolling.current = false;
    };
  }, [page]);
  useEffect(() => {
    const frame = outer.current;
    if (!frame) return;
    const content = inner.current;
    if (!frame || !content) return;
    let previous = 0;
    let animation: Animation | null = null;
    const observer = new ResizeObserver(() => {
      const height = content.getBoundingClientRect().height;
      if (!height || Math.abs(height - previous) < 1) return;
      const from = frame.getBoundingClientRect().height;
      animation?.cancel();
      if (scrolling.current) {
        frame.style.height = Math.max(from, height) + "px";
        previous = height;
        return;
      }
      frame.style.height = `${height}px`;
      if (
        previous &&
        Math.abs(from - height) > 1 &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        animation = frame.animate(
          [{ height: `${from}px` }, { height: `${height}px` }],
          { duration: 220, easing: "cubic-bezier(.2,.75,.25,1)" },
        );
      }
      previous = height;
    });
    observer.observe(content);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, []);
  return (
    <div tabIndex={-1} ref={outer} className={`stable-region ${className}`}>
      <div ref={inner} className="stable-region-inner">
        {children}
      </div>
    </div>
  );
}
