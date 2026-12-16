"use client";
import { CrmLink as Link } from "../CrmLink";
import { Menu } from "@mantine/core";
import { IconChevronDown } from "@tabler/icons-react";
import type { ReactNode } from "react";
import styles from "./TemplateNavigation.module.css";

export type TemplateNavItem = {
  label: string;
  href?: string;
  icon?: ReactNode;
  children?: { label: string; href: string }[];
};
export function TemplateNavigation({
  items,
  activePath,
  label,
}: {
  items: TemplateNavItem[];
  activePath?: string;
  label: string;
}) {
  return (
    <nav aria-label={label} className={styles.navigation}>
      {items.map((item) =>
        item.children?.length ? (
          <Menu key={item.label} position="bottom-start" shadow="md" withinPortal>
            <Menu.Target>
              <button
                type="button"
                className={styles.link}
                data-active={item.children.some((child) => child.href === activePath) || undefined}
              >
                {item.icon}
                <span>{item.label}</span>
                <IconChevronDown size={14} />
              </button>
            </Menu.Target>
            <Menu.Dropdown>
              {item.children.map((child) => (
                <Menu.Item
                  key={child.href}
                  component={Link}
                  href={child.href}
                  color={
                    activePath === child.href ? "var(--ui-primary-color-light-color)" : undefined
                  }
                  aria-current={activePath === child.href ? "page" : undefined}
                >
                  {child.label}
                </Menu.Item>
              ))}
            </Menu.Dropdown>
          </Menu>
        ) : (
          <Link
            key={item.label}
            href={item.href ?? "/"}
            className={styles.link}
            data-active={activePath === item.href || undefined}
            aria-current={activePath === item.href ? "page" : undefined}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ),
      )}
    </nav>
  );
}
