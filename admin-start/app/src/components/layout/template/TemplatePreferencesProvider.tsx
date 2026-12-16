"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useMediaQuery } from "@mantine/hooks";
import { createLocalStore } from "../../../lib/localStore";
import {
  DEFAULT_TEMPLATE_PREFERENCES,
  TEMPLATE_APPEARANCE_COOKIE,
  readTemplatePreferences,
  templateAccentVariables,
  type TemplatePreferences,
} from "../../../lib/templatePreferences";

const PreferencesContext = createContext<{
  preferences: TemplatePreferences;
  appearance: "light" | "dark";
  update: (patch: Partial<TemplatePreferences>) => void;
  reset: () => void;
} | null>(null);

export function TemplatePreferencesProvider({
  children,
  storageKey,
  initialAppearance = "light",
}: {
  children: ReactNode;
  storageKey: string;
  initialAppearance?: "light" | "dark";
}) {
  const store = useMemo(
    () =>
      createLocalStore<unknown>(storageKey, {
        ...DEFAULT_TEMPLATE_PREFERENCES,
        appearance: initialAppearance,
      }),
    [storageKey, initialAppearance],
  );
  const raw = store.use();
  const preferences = useMemo(() => readTemplatePreferences(raw), [raw]);
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)", initialAppearance === "dark");
  const appearance =
    preferences.appearance === "system" ? (systemDark ? "dark" : "light") : preferences.appearance;
  const update = useCallback(
    (patch: Partial<TemplatePreferences>) => {
      store.set((previous: unknown) =>
        readTemplatePreferences({ ...readTemplatePreferences(previous), ...patch }),
      );
    },
    [store],
  );
  const reset = useCallback(() => store.set(DEFAULT_TEMPLATE_PREFERENCES), [store]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark-mode", appearance === "dark");
    root.dataset.templateMode = appearance;
    document.cookie = `${TEMPLATE_APPEARANCE_COOKIE}=${appearance}; Path=/; Max-Age=31536000; SameSite=Lax`;
    root.dir = preferences.direction;
    root.style.setProperty(
      "--template-footer-offset",
      preferences.footerVisible && preferences.footerStyle === "fixed" ? "48px" : "0px",
    );
    root.dataset.templateAccent = preferences.accent;
    root.dataset.templateDensity = preferences.density;
    for (const key of ["--font-body", "--font-display"]) {
      if (preferences.fontFamily === DEFAULT_TEMPLATE_PREFERENCES.fontFamily)
        root.style.removeProperty(key);
      else
        root.style.setProperty(
          key,
          '"' + preferences.fontFamily + '", var(--font-google-sans), sans-serif',
        );
    }
    root.style.setProperty("--template-font-size", `${preferences.fontSize}px`);
    for (const [size, offset] of Object.entries({ xs: -2, sm: 0, md: -1, lg: 4, xl: 6 }))
      root.style.setProperty(`--ui-font-size-${size}`, `${preferences.fontSize + offset}px`);
    for (const [key, value] of Object.entries(
      templateAccentVariables(preferences.accent, appearance === "dark", preferences.customColor),
    ))
      root.style.setProperty(key, value);
  }, [
    appearance,
    preferences.accent,
    preferences.fontFamily,
    preferences.fontSize,
    preferences.density,
    preferences.customColor,
    preferences.direction,
    preferences.footerVisible,
    preferences.footerStyle,
  ]);

  return (
    <PreferencesContext.Provider value={{ preferences, appearance, update, reset }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function useTemplatePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("TemplatePreferencesProvider is required");
  return context;
}
