"use client";
import {
  ActionIcon,
  Accordion,
  ColorInput,
  Drawer,
  Group,
  NumberInput,
  Select,
  Switch,
  SegmentedControl,
  Stack,
  Text,
  TextInput,
  Tooltip,
} from "@mantine/core";
import { IconAdjustments, IconCheck, IconRestore, IconColorSwatch } from "@tabler/icons-react";
import { useState } from "react";
import { useTranslations } from "../../../lib/uiMessages";
import {
  withTemplateAppearance,
  withTemplateContainerWidth,
  contrastInk,
  TEMPLATE_DENSITIES,
  TEMPLATE_FONTS,
  TEMPLATE_FONT_SIZES,
  TEMPLATE_ACCENTS,
  TEMPLATE_APPEARANCES,
  TEMPLATE_LAYOUTS,
  TEMPLATE_PALETTES,
  TEMPLATE_WIDTHS,
  TEMPLATE_PRESETS,
  TEMPLATE_REGION_PALETTES,
  TEMPLATE_CONTAINER_MIN,
  TEMPLATE_CONTAINER_MAX,
  type TemplatePreferences,
} from "../../../lib/templatePreferences";
import { useTemplatePreferences } from "./TemplatePreferencesProvider";
import styles from "./TemplateCustomizer.module.css";

export function TemplateCustomizer({ onLayoutChange }: { onLayoutChange?: () => void }) {
  const t = useTranslations("shell.customizer");
  const { preferences, update, reset } = useTemplatePreferences();
  const [opened, setOpened] = useState(false);
  const regionColor = (region: "main" | "navbar" | "toolbar" | "footer") => (
    <Select
      label={t(`regions.${region}`)}
      value={preferences[`${region}Palette`]}
      allowDeselect={false}
      data={TEMPLATE_REGION_PALETTES.map((value) => ({ value, label: t(`palettes.${value}`) }))}
      onChange={(value) => value && update({ [`${region}Palette`]: value })}
    />
  );
  return (
    <>
      <Tooltip label={t("open")}>
        <ActionIcon
          variant="light"
          size="lg"
          aria-label={t("open")}
          onClick={() => setOpened(true)}
        >
          <IconAdjustments size={20} />
        </ActionIcon>
      </Tooltip>
      <Drawer
        opened={opened}
        onClose={() => setOpened(false)}
        position="right"
        size={400}
        title={
          <Group justify="space-between" w="100%">
            <Text fw={600}>{t("title")}</Text>
            <Tooltip label={t("reset")}>
              <ActionIcon
                variant="subtle"
                color="gray"
                aria-label={t("reset")}
                onClick={() => {
                  onLayoutChange?.();
                  reset();
                }}
              >
                <IconRestore size={19} />
              </ActionIcon>
            </Tooltip>
          </Group>
        }
      >
        <Stack gap="xl">
          <Text size="sm" c="dimmed">
            {t("description")}
          </Text>
          <Accordion
            multiple
            defaultValue={["layout"]}
            variant="separated"
            styles={{
              item: { overflow: "hidden" },
              control: {
                background: "color-mix(in srgb, var(--ui-color-text) 8%, var(--ui-color-body))",
                borderBottom: "1px solid var(--ui-color-default-border)",
              },
              label: { fontWeight: 600, fontSize: 14, paddingBlock: 14 },
              content: { paddingTop: 16 },
            }}
          >
            <Accordion.Item value="layout">
              <Accordion.Control>{t("groups.layout")}</Accordion.Control>
              <Accordion.Panel>
                <Stack gap="lg">
                  {" "}
                  <section>
                    <Text fw={600} size="sm" mb="sm">
                      {t("layout")}
                    </Text>
                    <div className={styles.layouts}>
                      {TEMPLATE_LAYOUTS.map((layout) => (
                        <button
                          key={layout}
                          type="button"
                          className={styles.layoutChoice}
                          aria-pressed={preferences.layout === layout}
                          onClick={() => {
                            onLayoutChange?.();
                            update({ layout });
                          }}
                        >
                          <span className={styles.preview} data-preview={layout} aria-hidden="true">
                            <i className={styles.previewHeader} />
                            <i className={styles.previewNav} />
                            <span className={styles.previewBody}>
                              <i />
                              <i />
                              <i />
                            </span>
                          </span>
                          <span className={styles.choiceLabel}>
                            {t(`layouts.${layout}`)}
                            {preferences.layout === layout && (
                              <IconCheck size={15} aria-hidden="true" />
                            )}
                          </span>
                        </button>
                      ))}
                    </div>
                    <Text size="xs" c="dimmed" mt="sm">
                      {t("layoutHint")}
                    </Text>
                  </section>{" "}
                  <section>
                    <Text fw={600} size="sm" mb="sm">
                      {t("width")}
                    </Text>
                    <SegmentedControl
                      fullWidth
                      size="xs"
                      value={preferences.contentWidth}
                      data={TEMPLATE_WIDTHS.map((value) => ({ value, label: t(value) }))}
                      onChange={(value) =>
                        update({ contentWidth: value as TemplatePreferences["contentWidth"] })
                      }
                    />
                    <NumberInput
                      mt="md"
                      description={t("containerWidthHint")}
                      allowDecimal={false}
                      allowNegative={false}
                      key={preferences.containerWidth}
                      label={t("containerWidth")}
                      defaultValue={preferences.containerWidth}
                      min={TEMPLATE_CONTAINER_MIN}
                      max={TEMPLATE_CONTAINER_MAX}
                      suffix=" px"
                      onBlur={(event) => {
                        const digits = event.currentTarget.value.replace(/[^0-9]/g, "");
                        update(
                          withTemplateContainerWidth(
                            preferences,
                            digits ? Number(digits) : Number.NaN,
                          ),
                        );
                      }}
                    />
                  </section>
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value="colors">
              <Accordion.Control>{t("groups.colors")}</Accordion.Control>
              <Accordion.Panel>
                <Stack gap="lg">
                  {" "}
                  <section>
                    <Text fw={600} size="sm" mb="sm">
                      {t("appearance")}
                    </Text>
                    <SegmentedControl
                      fullWidth
                      value={preferences.appearance}
                      data={TEMPLATE_APPEARANCES.map((value) => ({ value, label: t(value) }))}
                      onChange={(value) =>
                        update(
                          withTemplateAppearance(
                            preferences,
                            value as TemplatePreferences["appearance"],
                          ),
                        )
                      }
                    />
                  </section>{" "}
                  <section>
                    <Text fw={600} size="sm" mb="sm">
                      {t("accent")}
                    </Text>
                    <Group gap="sm">
                      {TEMPLATE_ACCENTS.map((accent) => (
                        <button
                          key={accent}
                          type="button"
                          className={styles.swatch}
                          style={{ backgroundColor: TEMPLATE_PALETTES[accent][6] }}
                          aria-label={t(`colors.${accent}`)}
                          aria-pressed={preferences.accent === accent}
                          title={t(`colors.${accent}`)}
                          onClick={() => update({ accent })}
                        >
                          {preferences.accent === accent && (
                            <IconCheck size={20} aria-hidden="true" />
                          )}
                        </button>
                      ))}
                      <button
                        type="button"
                        className={styles.swatch}
                        style={{
                          backgroundColor: preferences.customColor,
                          color: contrastInk(preferences.customColor),
                        }}
                        aria-label={t("customColor")}
                        title={`${t("customColor")} ${preferences.customColor}`}
                        aria-pressed={preferences.accent === "custom"}
                        onClick={() => update({ accent: "custom" })}
                      >
                        {preferences.accent === "custom" ? (
                          <IconCheck size={20} />
                        ) : (
                          <IconColorSwatch size={20} />
                        )}
                      </button>
                    </Group>
                    <ColorInput
                      label={t("customColor")}
                      placeholder="#7F56D9"
                      format="hex"
                      mt="md"
                      value={preferences.customColor}
                      onChangeEnd={(customColor) => {
                        if (
                          /^#[0-9a-f]{6}$/i.test(customColor) &&
                          (customColor.toLowerCase() !== preferences.customColor.toLowerCase() ||
                            preferences.accent === "custom")
                        )
                          update({ accent: "custom", customColor });
                      }}
                    />
                  </section>{" "}
                  <section>
                    <Text fw={600} size="sm" mb="sm">
                      {t("presets")}
                    </Text>
                    <div className={styles.layouts}>
                      {TEMPLATE_PRESETS.map(({ id, ...preset }) => (
                        <button
                          key={id}
                          className={styles.layoutChoice}
                          type="button"
                          onClick={() => update(preset)}
                          aria-pressed={Object.entries(preset).every(
                            ([key, value]) =>
                              preferences[key as keyof TemplatePreferences] === value,
                          )}
                        >
                          <span
                            className={styles.presetPreview}
                            style={{
                              background: preset.appearance === "dark" ? "#151922" : "#f5f6f8",
                              borderLeftColor:
                                preset.navbarPalette === "light"
                                  ? "#e9eaeb"
                                  : TEMPLATE_PALETTES[preset.accent][7],
                              borderTopColor: preset.appearance === "dark" ? "#151922" : "#fff",
                              borderBottomColor:
                                preset.footerPalette === "brand"
                                  ? TEMPLATE_PALETTES[preset.accent][7]
                                  : preset.appearance === "dark"
                                    ? "#151922"
                                    : "#fff",
                            }}
                            aria-hidden="true"
                          >
                            <i style={{ background: TEMPLATE_PALETTES[preset.accent][6] }} />
                            <i />
                            <i />
                          </span>
                          <span className={styles.choiceLabel}>{t(`presetNames.${id}`)}</span>
                        </button>
                      ))}
                    </div>
                  </section>
                  {regionColor("main")}
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value="menu">
              <Accordion.Control>{t("groups.menu")}</Accordion.Control>
              <Accordion.Panel>
                <Stack gap="lg">
                  {" "}
                  <Stack gap="sm">
                    <Switch
                      label={t("navbar")}
                      checked={preferences.navbarVisible}
                      onChange={(e) => update({ navbarVisible: e.currentTarget.checked })}
                    />
                    <Select
                      label={t("position")}
                      value={preferences.navbarPosition}
                      disabled={!preferences.navbarVisible || preferences.layout === "horizontal"}
                      data={[
                        { value: "left", label: t("left") },
                        { value: "right", label: t("right") },
                      ]}
                      allowDeselect={false}
                      onChange={(v) =>
                        v && update({ navbarPosition: v as TemplatePreferences["navbarPosition"] })
                      }
                    />
                    <Select
                      label={t("navStyle")}
                      value={preferences.navbarStyle}
                      disabled={!preferences.navbarVisible || preferences.layout === "horizontal"}
                      data={[
                        { value: "tree", label: t("tree") },
                        { value: "tabbed", label: t("tabbed") },
                      ]}
                      allowDeselect={false}
                      onChange={(v) =>
                        v && update({ navbarStyle: v as TemplatePreferences["navbarStyle"] })
                      }
                    />
                    <Switch
                      label={t("folded")}
                      disabled={preferences.navbarStyle !== "tabbed"}
                      checked={preferences.tabbedFolded}
                      onChange={(e) => update({ tabbedFolded: e.currentTarget.checked })}
                    />
                  </Stack>
                  {regionColor("navbar")}
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>{" "}
            {(["toolbar", "footer"] as const).map((bar) => (
              <Accordion.Item key={bar} value={bar}>
                <Accordion.Control>{t(`${bar}Section`)}</Accordion.Control>
                <Accordion.Panel>
                  <Stack gap="md">
                    <Switch
                      label={t(bar)}
                      checked={preferences[`${bar}Visible`]}
                      onChange={(e) => update({ [`${bar}Visible`]: e.currentTarget.checked })}
                    />
                    <Select
                      label={t(`${bar}Behavior`)}
                      description={t(`${bar}Hint`)}
                      value={preferences[`${bar}Style`]}
                      disabled={!preferences[`${bar}Visible`]}
                      allowDeselect={false}
                      data={[
                        { value: "fixed", label: t("fixedOnScroll") },
                        { value: "static", label: t("static") },
                      ]}
                      onChange={(v) => v && update({ [`${bar}Style`]: v })}
                    />
                    {bar === "toolbar" && regionColor("toolbar")}
                    {bar === "footer" && (
                      <>
                        <TextInput
                          label={t("footerText")}
                          placeholder={t("footerTextPlaceholder")}
                          value={preferences.footerText}
                          maxLength={120}
                          disabled={!preferences.footerVisible}
                          onChange={(event) => update({ footerText: event.currentTarget.value })}
                        />
                        <Select
                          label={t("regions.footer")}
                          value={preferences.footerPalette}
                          disabled={!preferences.footerVisible}
                          allowDeselect={false}
                          data={TEMPLATE_REGION_PALETTES.map((value) => ({
                            value,
                            label: t(`palettes.${value}`),
                          }))}
                          onChange={(value) =>
                            value &&
                            update({
                              footerPalette: value as TemplatePreferences["footerPalette"],
                            })
                          }
                        />
                      </>
                    )}
                  </Stack>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
            <Accordion.Item value="typography">
              <Accordion.Control>{t("groups.typography")}</Accordion.Control>
              <Accordion.Panel>
                <Stack gap="lg">
                  <Select
                    label={t("fontFamily")}
                    value={preferences.fontFamily}
                    allowDeselect={false}
                    data={TEMPLATE_FONTS}
                    onChange={(value) =>
                      value && update({ fontFamily: value as TemplatePreferences["fontFamily"] })
                    }
                  />
                  <Select
                    label={t("fontSize")}
                    value={String(preferences.fontSize)}
                    allowDeselect={false}
                    data={TEMPLATE_FONT_SIZES.map((value) => ({
                      value: String(value),
                      label: `${value} px`,
                    }))}
                    onChange={(value) =>
                      value &&
                      update({ fontSize: Number(value) as TemplatePreferences["fontSize"] })
                    }
                  />
                  <Select
                    label={t("density")}
                    value={preferences.density}
                    allowDeselect={false}
                    data={TEMPLATE_DENSITIES.map((value) => ({
                      value,
                      label: t(`densities.${value}`),
                    }))}
                    onChange={(value) =>
                      value && update({ density: value as TemplatePreferences["density"] })
                    }
                  />
                  <Text size="xs" c="dimmed">
                    {t("typographyHint")}
                  </Text>
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value="advanced">
              <Accordion.Control>{t("groups.advanced")}</Accordion.Control>
              <Accordion.Panel>
                <Stack gap="lg">
                  {" "}
                  <Switch
                    label={t("scrollbars")}
                    checked={preferences.customScrollbars}
                    onChange={(e) => update({ customScrollbars: e.currentTarget.checked })}
                  />
                  <Select
                    label={t("direction")}
                    value={preferences.direction}
                    allowDeselect={false}
                    data={[
                      { value: "ltr", label: "LTR" },
                      { value: "rtl", label: "RTL" },
                    ]}
                    onChange={(value) =>
                      value && update({ direction: value as TemplatePreferences["direction"] })
                    }
                  />
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </Stack>
      </Drawer>
    </>
  );
}
