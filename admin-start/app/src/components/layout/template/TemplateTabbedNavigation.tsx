"use client";
import { CrmLink as Link } from "../CrmLink";
import { IconX } from "@tabler/icons-react";
import { useEffect, useId, useRef, useState } from "react";
import type { TemplateNavItem } from "./TemplateNavigation";
import styles from "./TemplateTabbedNavigation.module.css";

export function TemplateTabbedNavigation({
  items,
  activePath,
  label,
  folded,
  onFoldChange,
  closeLabel,
}: {
  items: TemplateNavItem[];
  activePath?: string;
  label: string;
  folded: boolean;
  onFoldChange: (value: boolean) => void;
  closeLabel: string;
}) {
  const panelId = useId();
  const [hovered, setHovered] = useState<string | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelHoverClose = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };
  useEffect(
    () => () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    },
    [],
  );
  const previewing = folded && hovered !== null;
  const panelVisible = !folded || previewing;
  const navRef = useRef<HTMLElement>(null);
  const collapse = () => {
    navRef.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
    setHovered(null);
    onFoldChange(true);
  };
  const activeGroup = items.find(
    (item) => item.href === activePath || item.children?.some((child) => child.href === activePath),
  );
  const [selected, setSelected] = useState<string | null>(null);
  const current =
    items.find((item) => item.label === (hovered ?? selected)) ?? activeGroup ?? items[0];
  return (
    <nav
      ref={navRef}
      className={styles.navigation}
      aria-label={label}
      onPointerEnter={cancelHoverClose}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") {
          cancelHoverClose();
          hoverTimer.current = setTimeout(() => setHovered(null), 150);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && panelVisible) {
          event.stopPropagation();
          collapse();
        }
      }}
    >
      <div className={styles.rail}>
        {items.map((item) =>
          item.children?.length ? (
            <button
              type="button"
              key={item.label}
              title={item.label}
              aria-label={item.label}
              aria-expanded={panelVisible && current === item}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  cancelHoverClose();
                  setHovered(item.label);
                }
              }}
              aria-controls={panelId}
              data-active={activeGroup === item}
              onClick={() => {
                cancelHoverClose();
                setSelected(item.label);
                setHovered(null);
                onFoldChange(false);
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ) : (
            <Link
              key={item.label}
              href={item.href ?? "/"}
              title={item.label}
              aria-current={activePath === item.href ? "page" : undefined}
              data-active={activePath === item.href}
              onPointerEnter={() => setHovered(null)}
              onClick={() => {
                setSelected(null);
                onFoldChange(true);
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ),
        )}
      </div>
      <div
        className={styles.panelShell}
        data-folded={!panelVisible}
        data-preview={previewing || undefined}
        id={panelId}
        inert={!panelVisible}
        aria-hidden={!panelVisible}
      >
        <div className={styles.panel} key={current?.label}>
          <div className={styles.panelHeader}>
            <strong>{current?.label}</strong>
            <button
              type="button"
              className={styles.close}
              aria-label={closeLabel}
              title={closeLabel}
              onClick={collapse}
            >
              <IconX size={17} />
            </button>
          </div>
          {current?.children?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              aria-current={activePath === child.href ? "page" : undefined}
              onClick={collapse}
            >
              {child.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
