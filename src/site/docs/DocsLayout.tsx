import * as React from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ContentState } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { UI } from "../content";
import { DocsSidebar } from "./DocsSidebar";

/**
 * Struktur dokumentasi: sidebar kiri yang bisa di-scroll (sticky di desktop,
 * scroll horizontal di mobile) dan konten di sebelahnya.
 *
 * Semua chrome (navbar, footer, background) memakai `SiteLayout` yang sama
 * dengan halaman lain.
 */
export function DocsLayout() {
  const { pick } = useLanguage();
  const { pathname, hash } = useLocation();

  // Dukung deep link `#/docs/<section>#<heading>` untuk menggulir ke heading.
  React.useEffect(() => {
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return (
    <div className="grid gap-4 lg:grid-cols-[230px_minmax(0,1fr)] lg:items-start">
      <nav
        aria-label={pick(UI.docsNavAria)}
        className="k-panel flex gap-1 overflow-x-auto p-2 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:flex-col lg:gap-3 lg:overflow-x-hidden lg:overflow-y-auto lg:p-3"
      >
        <div className="hidden flex-col gap-0.5 lg:flex">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
            {pick(UI.docsEyebrow)}
          </span>
          <span className="font-display text-sm font-bold text-content">
            {pick(UI.docsTitle)}
          </span>
        </div>
        <DocsSidebar />
      </nav>

      <div className="min-w-0">
        <Outlet />
      </div>
    </div>
  );
}

/**
 * Fallback loading ringan untuk halaman docs yang di-lazy-load, tetap berada
 * di dalam area konten layout docs.
 */
export function DocsLoading() {
  const { t } = useLanguage();
  return (
    <div className="k-panel p-6">
      <ContentState state="loading" title={t("app.loadingPage")} />
    </div>
  );
}
