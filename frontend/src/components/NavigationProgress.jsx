"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import NextLink, { useLinkStatus } from "next/link";
import { LoaderCircle } from "lucide-react";
const NavigationContext = createContext(null);
export function NavigationProvider({ children }) {
  const pending = useRef(new Set());
  const [active, setActive] = useState(false);
  const pathname = usePathname();
  const update = useCallback((id, value) => {
    if (value) pending.current.add(id);
    else pending.current.delete(id);
    setActive(pending.current.size > 0);
  }, []);
  useEffect(() => {
    pending.current.clear();
    setActive(false);
  }, [pathname]);
  return (
    <NavigationContext.Provider value={update}>
      {children}
      <div
        className={`navigation-progress ${active ? "is-pending" : ""}`}
        aria-hidden="true"
      >
        <span />
      </div>
      <div
        className={`navigation-status ${active ? "is-pending" : ""}`}
        role="status"
        aria-live="polite"
      >
        {active && (
          <>
            <LoaderCircle size={17} />
            <span>Đang mở một chốn mới…</span>
          </>
        )}
      </div>
    </NavigationContext.Provider>
  );
}
function Pending() {
  const { pending } = useLinkStatus();
  const update = useContext(NavigationContext);
  const id = useId();
  useEffect(() => {
    update?.(id, pending);
    return () => update?.(id, false);
  }, [pending, update, id]);
  return null;
}
export default function RouteLink({ children, ...props }) {
  return (
    <NextLink {...props}>
      {children}
      <Pending />
    </NextLink>
  );
}
