import { z } from "zod";

export const TEMPLATE_LAYOUTS = ["sidebar", "compact", "horizontal", "mixed"] as const;
export const TEMPLATE_ACCENTS = [
  "violet",
  "blue",
  "teal",
  "orange",
  "green",
  "rose",
  "indigo",
  "cyan",
  "slate",
] as const;
export const TEMPLATE_APPEARANCES = ["light", "dark", "system"] as const;
export const TEMPLATE_WIDTHS = ["fluid", "boxed", "container"] as const;
export const TEMPLATE_REGION_PALETTES = ["inherit", "light", "dark", "brand"] as const;
export const TEMPLATE_NAV_STYLES = ["tree", "tabbed"] as const;
export const TEMPLATE_POSITIONS = ["left", "right"] as const;
export const TEMPLATE_BAR_STYLES = ["fixed", "static"] as const;
export const TEMPLATE_DIRECTIONS = ["ltr", "rtl"] as const;
export const TEMPLATE_DENSITIES = ["compact", "standard", "comfortable"] as const;
export const TEMPLATE_FONTS = [
  "Google Sans",
  "Inter",
  "Manrope",
  "Montserrat",
  "Nunito",
  "Open Sans",
  "Roboto",
  "Work Sans",
  "Source Sans 3",
  "Noto Sans",
] as const;
export const TEMPLATE_FONT_SIZES = [13, 14, 15] as const;
export const TEMPLATE_CONTAINER_MIN = 768;
export const TEMPLATE_CONTAINER_MAX = 1920;
export const TEMPLATE_APPEARANCE_COOKIE = "admin-template-appearance";
export const TEMPLATE_STORAGE_KEY = "admin-template-preferences:v1";

export const DEFAULT_TEMPLATE_PREFERENCES = {
  fontFamily: TEMPLATE_FONTS[0],
  fontSize: 14,
  density: "standard",
  layout: "sidebar",
  accent: "custom",
  customColor: "#2563eb",
  appearance: "light",
  contentWidth: "fluid",
  containerWidth: 1280,
  navbarVisible: true,
  navbarPosition: "left",
  navbarStyle: "tree",
  tabbedFolded: false,
  toolbarVisible: true,
  toolbarStyle: "fixed",
  footerVisible: false,
  footerStyle: "static",
  footerText: "CongDongWeb · Admin",
  mainPalette: "inherit",
  navbarPalette: "inherit",
  toolbarPalette: "inherit",
  footerPalette: "inherit",
  customScrollbars: true,
  direction: "ltr",
} as const;

const schema = z
  .object({
    fontFamily: z.enum(TEMPLATE_FONTS).catch(DEFAULT_TEMPLATE_PREFERENCES.fontFamily),
    fontSize: z.union([z.literal(13), z.literal(14), z.literal(15)]).catch(14),
    density: z.enum(TEMPLATE_DENSITIES).catch("standard"),
    layout: z.enum(TEMPLATE_LAYOUTS).catch(DEFAULT_TEMPLATE_PREFERENCES.layout),
    accent: z.enum([...TEMPLATE_ACCENTS, "custom"]).catch(DEFAULT_TEMPLATE_PREFERENCES.accent),
    customColor: z
      .string()
      .regex(/^#[0-9a-f]{6}$/i)
      .catch(DEFAULT_TEMPLATE_PREFERENCES.customColor),
    appearance: z.enum(TEMPLATE_APPEARANCES).catch(DEFAULT_TEMPLATE_PREFERENCES.appearance),
    contentWidth: z.enum(TEMPLATE_WIDTHS).catch(DEFAULT_TEMPLATE_PREFERENCES.contentWidth),
    containerWidth: z
      .number()
      .int()
      .min(TEMPLATE_CONTAINER_MIN)
      .max(TEMPLATE_CONTAINER_MAX)
      .catch(1280),
    navbarVisible: z.boolean().catch(true),
    navbarPosition: z.enum(TEMPLATE_POSITIONS).catch("left"),
    navbarStyle: z.enum(TEMPLATE_NAV_STYLES).catch("tree"),
    tabbedFolded: z.boolean().catch(false),
    toolbarVisible: z.boolean().catch(true),
    toolbarStyle: z.enum(TEMPLATE_BAR_STYLES).catch("fixed"),
    footerVisible: z.boolean().catch(false),
    footerStyle: z.enum(TEMPLATE_BAR_STYLES).catch("static"),
    footerText: z.string().max(120).catch(DEFAULT_TEMPLATE_PREFERENCES.footerText),
    mainPalette: z.enum(TEMPLATE_REGION_PALETTES).catch("inherit"),
    navbarPalette: z.enum(TEMPLATE_REGION_PALETTES).catch("inherit"),
    toolbarPalette: z.enum(TEMPLATE_REGION_PALETTES).catch("inherit"),
    footerPalette: z.enum(TEMPLATE_REGION_PALETTES).catch("inherit"),
    customScrollbars: z.boolean().catch(true),
    direction: z.enum(TEMPLATE_DIRECTIONS).catch("ltr"),
  })
  .catch(DEFAULT_TEMPLATE_PREFERENCES);

export type TemplatePreferences = z.infer<typeof schema>;
export type TemplateLayout = TemplatePreferences["layout"];
export type TemplateAccent = TemplatePreferences["accent"];
export function readTemplatePreferences(value: unknown): TemplatePreferences {
  const preferences = schema.parse(value);
  if (preferences.accent === "violet" && preferences.customColor.toLowerCase() === "#7f56d9") {
    preferences.accent = "custom";
    preferences.customColor = DEFAULT_TEMPLATE_PREFERENCES.customColor;
  }
  if (
    preferences.accent === "custom" &&
    ["#304b8e", "#244b83"].includes(preferences.customColor.toLowerCase())
  ) {
    preferences.customColor = DEFAULT_TEMPLATE_PREFERENCES.customColor;
  }
  return preferences;
}

function shades(hex: string) {
  const base = /^#[0-9a-f]{6}$/i.test(hex) ? hex : DEFAULT_TEMPLATE_PREFERENCES.customColor;
  const rgb = [1, 3, 5].map((index) => parseInt(base.slice(index, index + 2), 16));
  return [0.95, 0.9, 0.8, 0.65, 0.45, 0.25, 0, -0.15, -0.3, -0.45].map(
    (amount) =>
      "#" +
      rgb
        .map((channel) =>
          Math.round(amount >= 0 ? channel + (255 - channel) * amount : channel * (1 + amount))
            .toString(16)
            .padStart(2, "0"),
        )
        .join(""),
  ) as [string, string, string, string, string, string, string, string, string, string];
}

function luminance(hex: string) {
  const channels = [1, 3, 5]
    .map((index) => parseInt(hex.slice(index, index + 2), 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrastRatio(foreground: string, background: string) {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function contrastInk(hex: string) {
  return contrastRatio("#101828", hex) > contrastRatio("#ffffff", hex) ? "#101828" : "#ffffff";
}

function readableAccent(hex: string, background: string, dark: boolean) {
  const rgb = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16));
  for (let step = 0; step <= 20; step++) {
    const candidate =
      "#" +
      rgb
        .map((channel) =>
          Math.round(channel + (((dark ? 255 : 0) - channel) * step) / 20)
            .toString(16)
            .padStart(2, "0"),
        )
        .join("");
    if (
      contrastRatio(candidate, background) >= 4.5 &&
      contrastRatio(candidate, dark ? "#242a36" : "#ffffff") >= 4.5
    )
      return candidate;
  }
  return contrastInk(background);
}

export const TEMPLATE_PALETTES = {
  green: shades("#16a34a"),
  rose: shades("#e11d48"),
  indigo: shades("#4f46e5"),
  cyan: shades("#0891b2"),
  slate: shades("#475569"),
  violet: [
    "#f9f5ff",
    "#f4ebff",
    "#e9d7fe",
    "#d6bbfb",
    "#b692f6",
    "#9e77ed",
    "#7f56d9",
    "#6941c6",
    "#53389e",
    "#42307d",
  ],
  blue: [
    "#eff8ff",
    "#d1e9ff",
    "#b2ddff",
    "#84caff",
    "#53b1fd",
    "#2e90fa",
    "#1570ef",
    "#175cd3",
    "#1849a9",
    "#194185",
  ],
  teal: [
    "#f0fdf9",
    "#ccfbef",
    "#99f6df",
    "#5fe9d0",
    "#2ed3b7",
    "#15b79e",
    "#0e9384",
    "#107569",
    "#125d56",
    "#134e48",
  ],
  orange: [
    "#fffaeb",
    "#fef0c7",
    "#fedf89",
    "#fec84b",
    "#fdb022",
    "#f79009",
    "#dc6803",
    "#b54708",
    "#93370d",
    "#7a2e0e",
  ],
} as const;

export function templatePalette(
  accent: TemplateAccent,
  customColor = DEFAULT_TEMPLATE_PREFERENCES.customColor as string,
) {
  return accent === "custom" ? shades(customColor) : TEMPLATE_PALETTES[accent];
}

export function templateAccentVariables(
  accent: TemplateAccent,
  dark: boolean,
  customColor = DEFAULT_TEMPLATE_PREFERENCES.customColor as string,
): Record<string, string> {
  const palette = templatePalette(accent, customColor);
  const brandShades = [25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const indexes = [0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 9];
  const softBackground = dark
    ? "#" +
      [1, 3, 5]
        .map((index) =>
          Math.round(
            parseInt(palette[6].slice(index, index + 2), 16) * 0.18 +
              parseInt("#151922".slice(index, index + 2), 16) * 0.82,
          )
            .toString(16)
            .padStart(2, "0"),
        )
        .join("")
    : palette[0];
  const foreground =
    accent === "custom"
      ? readableAccent(palette[6], softBackground, dark)
      : dark
        ? palette[3]
        : palette[7];
  return {
    "--template-accent-foreground": foreground,
    "--template-accent-light-foreground":
      accent === "custom" ? readableAccent(palette[6], palette[0], false) : palette[7],
    "--template-accent-dark-foreground":
      accent === "custom" ? readableAccent(palette[6], "#454950", true) : palette[3],
    ...Object.fromEntries(
      brandShades.map((shade, index) => [`--color-brand-${shade}`, palette[indexes[index]]]),
    ),
    ...Object.fromEntries(palette.map((value, index) => [`--ui-color-brandBlue-${index}`, value])),
    "--ui-primary-color-filled": palette[6],
    "--ui-primary-color-light": dark
      ? `color-mix(in srgb, ${palette[6]} 18%, #151922)`
      : palette[0],
    "--ui-primary-color-light-color": foreground,
    "--ui-primary-color-6": palette[6],
    "--template-accent-hover": palette[7],
    "--template-accent": palette[6],
    "--template-on-accent": accent === "custom" ? contrastInk(palette[6]) : "#ffffff",
    "--template-on-brand": accent === "custom" ? contrastInk(palette[7]) : "#ffffff",
  };
}

export const TEMPLATE_PRESETS = [
  {
    id: "studio",
    appearance: "light",
    accent: "violet",
    mainPalette: "inherit",
    navbarPalette: "light",
    toolbarPalette: "light",
    footerPalette: "light",
  },
  {
    id: "ocean",
    appearance: "light",
    accent: "blue",
    mainPalette: "inherit",
    navbarPalette: "brand",
    toolbarPalette: "light",
    footerPalette: "light",
  },
  {
    id: "forest",
    appearance: "light",
    accent: "teal",
    mainPalette: "inherit",
    navbarPalette: "brand",
    toolbarPalette: "light",
    footerPalette: "brand",
  },
  {
    id: "midnight",
    appearance: "dark",
    accent: "blue",
    mainPalette: "inherit",
    navbarPalette: "brand",
    toolbarPalette: "inherit",
    footerPalette: "inherit",
  },
] as const;

export function withTemplateAppearance(
  preferences: TemplatePreferences,
  appearance: TemplatePreferences["appearance"],
): TemplatePreferences {
  return {
    ...preferences,
    appearance,
    mainPalette: preferences.mainPalette === "brand" ? "brand" : "inherit",
    navbarPalette: preferences.navbarPalette === "brand" ? "brand" : "inherit",
    toolbarPalette: preferences.toolbarPalette === "brand" ? "brand" : "inherit",
    footerPalette: preferences.footerPalette === "brand" ? "brand" : "inherit",
  };
}

export function withTemplateContainerWidth(
  preferences: TemplatePreferences,
  width: number,
): TemplatePreferences {
  const containerWidth = Number.isFinite(width)
    ? Math.max(TEMPLATE_CONTAINER_MIN, Math.min(TEMPLATE_CONTAINER_MAX, Math.round(width)))
    : preferences.containerWidth;
  if (containerWidth === preferences.containerWidth) return preferences;
  return {
    ...preferences,
    containerWidth,
    contentWidth: preferences.contentWidth === "fluid" ? "container" : preferences.contentWidth,
  };
}
