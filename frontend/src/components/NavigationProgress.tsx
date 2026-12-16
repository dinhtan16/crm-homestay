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
import BrandLoading from "./BrandLoading";
const NavigationContext = createContext<
  ((id: string, value: boolean) => void) | null
>(null);
export function NavigationProvider({ children }: React.PropsWithChildren) {
  const pending = useRef(new Set<string>());
  const [active, setActive] = useState(false);
  const pathname = usePathname();
  const update = useCallback((id: string, value: boolean) => {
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
      {active && (
        <div className="navigation-loading">
          <BrandLoading />
        </div>
      )}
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
export default function RouteLink({
  children,
  ...props
}: React.ComponentProps<typeof NextLink>) {
  return (
    <NextLink {...props}>
      {children}
      <Pending />
    </NextLink>
  );
}
