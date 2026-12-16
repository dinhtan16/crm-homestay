"use client";
import { useEffect, useRef } from "react";

// Animate measured content height so filters and pagination move the page smoothly.
export default function StableRegion({ children, className = "" }) {
  const outer = useRef(null);
  const inner = useRef(null);
  useEffect(() => {
    const frame = outer.current;
    const content = inner.current;
    if (!frame || !content) return;
    let previous = 0;
    let animation = null;
    const observer = new ResizeObserver(() => {
      const height = content.getBoundingClientRect().height;
      if (!height || Math.abs(height - previous) < 1) return;
      const from = frame.getBoundingClientRect().height;
      frame.style.height = `${height}px`;
      animation?.cancel();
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
    <div ref={outer} className={`stable-region ${className}`}>
      <div ref={inner} className="stable-region-inner">
        {children}
      </div>
    </div>
  );
}
