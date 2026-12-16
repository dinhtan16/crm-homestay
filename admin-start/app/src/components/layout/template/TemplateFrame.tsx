"use client";
import type { CSSProperties, ReactNode } from "react";
import type { TemplatePreferences } from "../../../lib/templatePreferences";
import styles from "./TemplateFrame.module.css";

export function TemplateFrame({
  preferences,
  header,
  sidebar,
  navigation,
  footer,
  sidebarWidth,
  children,
}: {
  preferences: TemplatePreferences;
  header: ReactNode;
  sidebar: ReactNode;
  navigation?: ReactNode;
  footer?: ReactNode;
  sidebarWidth?: number;
  children: ReactNode;
}) {
  const p = preferences;
  return (
    <div
      className={styles.frame}
      data-theme-style="standard"
      data-layout={p.layout}
      data-content-width={p.contentWidth}
      data-navbar-visible={p.navbarVisible}
      data-navbar-position={p.navbarPosition}
      data-toolbar-visible={p.toolbarVisible}
      data-toolbar-style={p.toolbarStyle}
      data-footer-visible={p.footerVisible}
      data-footer-style={p.footerStyle}
      data-scrollbars={p.customScrollbars}
      dir={p.direction}
      style={
        {
          "--template-container-width": `${p.containerWidth}px`,
          ...(sidebarWidth ? { "--template-sidebar-size": `${sidebarWidth}px` } : {}),
        } as CSSProperties
      }
    >
      <a href="#main-content" className={styles.skipLink}>
        Skip to content
      </a>
      {p.toolbarVisible && (
        <header
          className={`${styles.header} ${styles.region}`}
          data-template-region
          data-palette={p.toolbarPalette}
        >
          {header}
        </header>
      )}
      {p.navbarVisible &&
        (p.layout === "horizontal" ? (
          <div
            className={`${styles.topNavigation} ${styles.region}`}
            data-template-region
            data-palette={p.navbarPalette}
          >
            {navigation}
          </div>
        ) : (
          <aside
            className={`${styles.sidebar} ${styles.region}`}
            data-template-region
            data-palette={p.navbarPalette}
          >
            {sidebar}
          </aside>
        ))}
      <main
        id="main-content"
        className={`${styles.main} ${styles.region}`}
        data-template-region
        data-palette={p.mainPalette}
      >
        <div className={styles.content}>{children}</div>
      </main>
      {p.footerVisible && (
        <footer
          className={`${styles.footer} ${styles.region}`}
          data-template-region
          data-palette={p.footerPalette}
        >
          {footer}
        </footer>
      )}
    </div>
  );
}
