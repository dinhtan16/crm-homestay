import { useState, type ReactNode } from "react";
import {
  ActionIcon,
  Box,
  Drawer,
  Modal,
  Popover,
  Select,
  Stack,
  Text,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import { useHotkeys, useMediaQuery, useLocalStorage } from "@mantine/hooks";
import { IconBell, IconBuildingStore, IconMenu2, IconSearch } from "@tabler/icons-react";
import { useRouterState } from "@tanstack/react-router";
import { TemplateFrame } from "./layout/template/TemplateFrame";
import { TemplateNavigation } from "./layout/template/TemplateNavigation";
import { TemplateTabbedNavigation } from "./layout/template/TemplateTabbedNavigation";
import { TemplateCustomizer } from "./layout/template/TemplateCustomizer";
import { useTemplatePreferences } from "./layout/template/TemplatePreferencesProvider";
import { Logo, MenuToggle, NavbarNested } from "./layout/NavbarNested";
import { navigation } from "./layout/navigation";
import { CrmLink } from "./layout/CrmLink";
import styles from "./layout/AdminShell.module.css";

export function AdminShell({ children }: { children: ReactNode }) {
  const { preferences, update } = useTemplatePreferences();
  const [opened, setOpened] = useState(false);
  const [searchOpened, setSearchOpened] = useState(false);
  const [query, setQuery] = useState("");
  const mobile = useMediaQuery("(max-width: 768px)", false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useHotkeys([["mod+K", () => setSearchOpened((value) => !value)]]);
  const layout = preferences.layout;
  const [mixedCollapsed, setMixedCollapsed] = useLocalStorage({
    key: "admin-start:mixed-collapsed",
    defaultValue: false,
  });
  const mixedSidebar = layout === "mixed" && preferences.navbarStyle !== "tabbed";
  const compact = layout === "compact" || (mixedSidebar && mixedCollapsed);
  const fullHeader = layout === "mixed" || layout === "horizontal";
  const items = navigation.map(({ icon: Icon, ...item }) => ({
    ...item,
    icon: <Icon size={17} />,
  }));
  const expand = () => {
    if (mixedSidebar) setMixedCollapsed(!mixedCollapsed);
    else update({ layout: compact ? "sidebar" : "compact" });
  };
  const showSearch = () => {
    setOpened(false);
    setSearchOpened(true);
  };
  const entries = navigation.flatMap(
    (item) => item.children ?? (item.href ? [{ label: item.label, href: item.href }] : []),
  );
  return (
    <>
      <TemplateFrame
        preferences={preferences}
        sidebarWidth={
          preferences.navbarStyle === "tabbed"
            ? compact || preferences.tabbedFolded
              ? 112
              : 312
            : mixedSidebar && compact
              ? 96
              : undefined
        }
        footer={
          <Text size="sm" truncate="end" title={preferences.footerText}>
            {preferences.footerText}
          </Text>
        }
        sidebar={
          preferences.navbarStyle === "tabbed" ? (
            <TemplateTabbedNavigation
              items={items}
              activePath={pathname}
              label="Menu quản trị"
              closeLabel="Đóng menu con"
              folded={compact || preferences.tabbedFolded}
              onFoldChange={(tabbedFolded) =>
                update({ tabbedFolded, ...(compact && !tabbedFolded ? { layout: "sidebar" } : {}) })
              }
            />
          ) : (
            <NavbarNested
              compact={compact}
              showBrand={!fullHeader || !preferences.toolbarVisible}
              onToggleCompact={expand}
              onNavigate={() => setOpened(false)}
              onSearch={showSearch}
            />
          )
        }
        navigation={
          <TemplateNavigation items={items} activePath={pathname} label="Menu quản trị" />
        }
        header={
          <div className={styles.header}>
            <div className={styles.brand}>
              <div
                className={styles.mobileMenu}
                data-visible={!preferences.navbarVisible || undefined}
              >
                <ActionIcon
                  variant="subtle"
                  color="gray"
                  aria-label="Mở menu điều hướng"
                  onClick={() => setOpened(!opened)}
                >
                  <IconMenu2 size={22} />
                </ActionIcon>
              </div>
              {!mobile && layout === "mixed" && preferences.navbarVisible && (
                <MenuToggle compact={compact} onToggleCompact={expand} />
              )}
              {(fullHeader || mobile) && <Logo width={mobile ? 96 : 110} />}
            </div>
            <div className={styles.actions}>
              <Box
                w={{ base: 40, sm: 260 }}
                miw={{ base: 40, sm: 200 }}
                maw={{ base: 40, sm: 260 }}
              >
                {mobile ? (
                  <ActionIcon variant="default" size="lg" aria-label="Chi nhánh đang làm việc">
                    <IconBuildingStore size={18} stroke={1.5} />
                  </ActionIcon>
                ) : (
                  <Select
                    aria-label="Chi nhánh đang làm việc"
                    size="sm"
                    allowDeselect={false}
                    leftSection={<IconBuildingStore size={16} stroke={1.5} />}
                    data={[{ value: "all", label: "Tất cả chi nhánh" }]}
                    value="all"
                  />
                )}
              </Box>
              <Popover width={280} position="bottom-end" withArrow>
                <Popover.Target>
                  <ActionIcon variant="subtle" color="gray" aria-label="Thông báo vận hành">
                    <IconBell size={20} />
                  </ActionIcon>
                </Popover.Target>
                <Popover.Dropdown>
                  <Text fw={600} size="sm">
                    Thông báo vận hành
                  </Text>
                  <Text size="sm" c="dimmed" mt="xs">
                    Chưa kết nối dịch vụ thông báo.
                  </Text>
                </Popover.Dropdown>
              </Popover>
              <TemplateCustomizer onLayoutChange={() => setMixedCollapsed(false)} />
            </div>
          </div>
        }
      >
        {children}
      </TemplateFrame>
      <Drawer
        opened={opened}
        onClose={() => setOpened(false)}
        title="Menu quản trị"
        size={300}
        padding={0}
        position={preferences.navbarPosition}
      >
        <Box h="calc(100dvh - 64px)">
          <NavbarNested
            showBrand={false}
            onNavigate={() => setOpened(false)}
            onSearch={showSearch}
          />
        </Box>
      </Drawer>
      {!preferences.toolbarVisible && (
        <div className={styles.recovery}>
          <ActionIcon
            variant="filled"
            size="lg"
            aria-label="Mở menu điều hướng"
            onClick={() => setOpened(true)}
          >
            <IconMenu2 size={20} />
          </ActionIcon>
          <TemplateCustomizer onLayoutChange={() => setMixedCollapsed(false)} />
        </div>
      )}
      <Modal
        opened={searchOpened}
        onClose={() => setSearchOpened(false)}
        title="Tìm kiếm nhanh"
        centered
      >
        <Stack>
          <TextInput
            aria-label="Tìm trang quản trị"
            placeholder="Tìm trang quản trị…"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            leftSection={<IconSearch size={18} />}
            data-autofocus
          />
          {entries
            .filter((item) =>
              item.label.toLocaleLowerCase("vi").includes(query.toLocaleLowerCase("vi")),
            )
            .map((item) => (
              <UnstyledButton
                key={item.href}
                renderRoot={(props) => <CrmLink {...props} href={item.href} />}
                p="sm"
                onClick={() => setSearchOpened(false)}
              >
                {item.label}
              </UnstyledButton>
            ))}
        </Stack>
      </Modal>
    </>
  );
}
