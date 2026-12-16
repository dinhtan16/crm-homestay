import { useEffect, type ReactNode } from "react";
import { DirectionProvider, MantineProvider, Input, Table, useDirection } from "@mantine/core";
import {
  TemplatePreferencesProvider,
  useTemplatePreferences,
} from "./template/TemplatePreferencesProvider";
import { TEMPLATE_STORAGE_KEY, templatePalette } from "../../lib/templatePreferences";

export function AdminUIProvider({ children }: { children: ReactNode }) {
  return (
    <TemplatePreferencesProvider storageKey={`${TEMPLATE_STORAGE_KEY}:admin-start`}>
      <DirectionProvider initialDirection="ltr" detectDirection={false}>
        <Theme>{children}</Theme>
      </DirectionProvider>
    </TemplatePreferencesProvider>
  );
}
function Theme({ children }: { children: ReactNode }) {
  const { appearance, preferences } = useTemplatePreferences();
  const { setDirection } = useDirection();
  useEffect(() => {
    setDirection(preferences.direction);
  }, [preferences.direction, setDirection]);
  const palette = [...templatePalette(preferences.accent, preferences.customColor)] as [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
  ];
  return (
    <MantineProvider
      forceColorScheme={appearance}
      theme={{
        fontFamily: "var(--font-body)",
        fontSizes: Object.fromEntries(
          Object.entries({ xs: -2, sm: 0, md: -1, lg: 4, xl: 6 }).map(([size, offset]) => [
            size,
            `${preferences.fontSize + offset}px`,
          ]),
        ),
        primaryColor: preferences.accent,
        autoContrast: preferences.accent === "custom",
        colors: { [preferences.accent]: palette, custom: palette, brandBlue: palette },
        defaultRadius: "md",
        spacing: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px" },
        headings: {
          sizes: {
            h1: { fontSize: "36px" },
            h2: { fontSize: "30px" },
            h3: { fontSize: "24px" },
            h4: { fontSize: "20px" },
            h5: { fontSize: "18px" },
            h6: { fontSize: "16px" },
          },
        },
        components: {
          Input: Input.extend({
            vars: () => ({
              wrapper: {
                "--input-height":
                  preferences.density === "compact"
                    ? "32px"
                    : preferences.density === "comfortable"
                      ? "44px"
                      : undefined,
              },
            }),
          }),
          Table: Table.extend({
            vars: () => ({
              table: {
                "--table-vertical-spacing":
                  preferences.density === "compact"
                    ? "7px"
                    : preferences.density === "comfortable"
                      ? "20px"
                      : undefined,
              },
            }),
          }),
        },
      }}
    >
      {children}
    </MantineProvider>
  );
}
