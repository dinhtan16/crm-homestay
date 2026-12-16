import { useState } from "react";
import { Group, Kbd, Text, Tooltip, UnstyledButton, Collapse } from "@mantine/core";
import {
  IconChevronRight,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconSearch,
} from "@tabler/icons-react";
import { useRouterState } from "@tanstack/react-router";
import { CrmLink } from "./CrmLink";
import { navigation } from "./navigation";
import { useTemplatePreferences } from "./template/TemplatePreferencesProvider";
import classes from "./NavbarNested.module.css";
import links from "./NavbarLinksGroup.module.css";

export function Logo({ width = 96 }: { width?: number }) {
  return (
    <CrmLink href="/" aria-label="Cộng Đồng Shop CRM — Tổng quan">
      <img
        src="/logo.png"
        alt="Cộng Đồng Shop"
        width={width}
        height={Math.round((width * 753) / 2189)}
      />
    </CrmLink>
  );
}
export function MenuToggle({
  compact,
  onToggleCompact,
}: {
  compact: boolean;
  onToggleCompact: () => void;
}) {
  return (
    <div className={classes.toggle}>
      <Tooltip label={compact ? "Mở rộng menu" : "Thu gọn menu"} position="bottom" withArrow>
        <UnstyledButton
          className={classes.toggleButton}
          visibleFrom="sm"
          aria-label={compact ? "Mở rộng menu" : "Thu gọn menu"}
          onClick={onToggleCompact}
        >
          {compact ? (
            <IconLayoutSidebarLeftExpand size={20} stroke={1.8} />
          ) : (
            <IconLayoutSidebarLeftCollapse size={20} stroke={1.8} />
          )}
        </UnstyledButton>
      </Tooltip>
    </div>
  );
}
export function NavbarNested({
  compact = false,
  showBrand = true,
  onToggleCompact = () => {},
  onNavigate,
  onSearch,
}: {
  compact?: boolean;
  showBrand?: boolean;
  onToggleCompact?: () => void;
  onNavigate?: () => void;
  onSearch: () => void;
}) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const { preferences } = useTemplatePreferences();
  const [expanded, setExpanded] = useState(true);
  return (
    <nav
      className={classes.navbar}
      data-side={preferences.navbarPosition}
      data-brand={showBrand || undefined}
      data-compact={compact || undefined}
      aria-label="Menu quản trị"
    >
      {showBrand && (
        <div className={classes.header}>
          <Group justify={compact ? "center" : "space-between"} wrap="nowrap">
            {!compact && <Logo />}
            <MenuToggle compact={compact} onToggleCompact={onToggleCompact} />
          </Group>
        </div>
      )}
      {!compact && (
        <UnstyledButton className={classes.search} onClick={onSearch} aria-label="Tìm kiếm nhanh">
          <Group gap="xs" wrap="nowrap">
            <IconSearch size={16} stroke={1.5} />
            <Text size="sm" c="dimmed" flex={1}>
              Tìm kiếm
            </Text>
            <Kbd size="xs">Ctrl + K</Kbd>
          </Group>
        </UnstyledButton>
      )}
      {!compact && (
        <Text size="xs" fw={600} c="dimmed" tt="uppercase" mt="sm" px="xs">
          Menu
        </Text>
      )}
      <div className={classes.links} style={{ overflowY: "auto" }}>
        <div className={classes.linksInner}>
          {navigation.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === path || item.children?.some((child) => child.href === path);
            const header = compact ? (
              <>
                <span className={links.railIcon}>
                  <Icon size={20} />
                </span>
                <Text size="xs" fw={500} ta="center" lh={1.25} mt={4}>
                  {item.label}
                </Text>
              </>
            ) : (
              <Group justify="space-between" gap={0}>
                <Group gap="sm" wrap="nowrap">
                  <Icon size={17} />
                  <Text size="sm" fw={500}>
                    {item.label}
                  </Text>
                </Group>
                {item.children && (
                  <IconChevronRight
                    className={links.chevron}
                    size={14}
                    style={{ transform: expanded ? "rotate(90deg)" : undefined }}
                  />
                )}
              </Group>
            );
            return item.children && !compact ? (
              <div key={item.label}>
                <UnstyledButton
                  className={links.control}
                  onClick={() => setExpanded(!expanded)}
                  aria-expanded={expanded}
                >
                  {header}
                </UnstyledButton>
                <Collapse expanded={expanded}>
                  {item.children.map((child) => (
                    <CrmLink
                      key={child.href}
                      href={child.href}
                      className={links.link}
                      data-active={path === child.href || undefined}
                      aria-current={path === child.href ? "page" : undefined}
                      onClick={onNavigate}
                    >
                      <span className={links.linkLabel}>{child.label}</span>
                    </CrmLink>
                  ))}
                </Collapse>
              </div>
            ) : (
              <UnstyledButton
                key={item.label}
                renderRoot={(props) => (
                  <CrmLink {...props} href={item.href ?? item.children![0].href} />
                )}
                className={compact ? links.rail : links.control}
                data-active={active || undefined}
                aria-current={active ? "page" : undefined}
                onClick={onNavigate}
              >
                {header}
              </UnstyledButton>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
