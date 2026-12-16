"use client";
import { useEffect, useRef, useState } from "react";
import { Badge, Group, Title, Tooltip } from "@mantine/core";
import styles from "./PageHeader.module.css";

// Page title block shared by every admin screen. `demo` marks screens rendering lib/demo data.
export function PageHeader({
  title,
  demo = true,
  actions,
}: {
  title: string;
  description?: string;
  group?: string;
  demo?: boolean;
  actions?: React.ReactNode;
}) {
  const headerRef = useRef<HTMLElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const update = () => {
      const header = headerRef.current;
      if (!header) return;
      const top = Number.parseFloat(getComputedStyle(header).top);
      setStuck(Number.isFinite(top) && header.getBoundingClientRect().top <= top + 0.5);
    };
    update();
    document.addEventListener("scroll", update, { capture: true, passive: true });
    window.addEventListener("resize", update);
    return () => {
      document.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <header ref={headerRef} className={styles.header} data-stuck={stuck || undefined}>
      <Group justify="space-between" align="center" gap="md">
        <div className={styles.titleGroup}>
          <Group gap="sm">
            <Title order={1} size="h3">
              {title}
            </Title>
            {demo && (
              <Tooltip label="Dữ liệu dùng để xem thử giao diện" withArrow>
                <Badge variant="light" color="orange">
                  Dữ liệu mẫu
                </Badge>
              </Tooltip>
            )}
          </Group>
        </div>
        {actions && <Group gap="xs">{actions}</Group>}
      </Group>
    </header>
  );
}
