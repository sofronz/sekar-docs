import * as React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Refresh, Sparkles } from "@sofronzz/sekar-ui";
import { ToggleButton, buttonVariants, cn } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { LIVE_PREVIEW_TABS, UI } from "../content";

/**
 * Section Live Preview di landing page.
 *
 * Menyematkan preview dashboard interaktif lewat `<iframe>` yang memuat route
 * hash app ini (dashboard, CMS, editor, atau theme playground). Tab mengganti
 * route di dalam iframe; tombol reload memuat ulang frame; tombol layar penuh
 * bernavigasi ke route preview aslinya.
 */
export function LivePreview() {
  const { pick } = useLanguage();
  const [activeId, setActiveId] = React.useState(LIVE_PREVIEW_TABS[0]!.id);
  const [reloadKey, setReloadKey] = React.useState(0);

  const activeTab = LIVE_PREVIEW_TABS.find((tab) => tab.id === activeId) ?? LIVE_PREVIEW_TABS[0]!;

  const base =
    typeof window === "undefined"
      ? ""
      : `${window.location.origin}${window.location.pathname}${window.location.search}`;
  const src = `${base}#${activeTab.route}`;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(UI.liveEyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(UI.liveTitle)}
        </h2>
        <p className="max-w-2xl text-sm text-content-muted">{pick(UI.liveSubtitle)}</p>
      </div>

      <div className="k-panel flex flex-col gap-3 p-3 md:p-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1.5" role="group">
            {LIVE_PREVIEW_TABS.map((tab) => (
              <ToggleButton
                key={tab.id}
                pressed={tab.id === activeId}
                onPressedChange={() => setActiveId(tab.id)}
              >
                {pick(tab.label)}
              </ToggleButton>
            ))}
          </div>

          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setReloadKey((key) => key + 1)}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border-2 border-border-strong bg-surface px-2.5 font-display text-xs font-semibold text-content shadow-pop-sm transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-none"
            >
              <Refresh className="h-3.5 w-3.5" />
              {pick(UI.liveReload)}
            </button>
            <Link
              to={activeTab.route}
              className={cn(
                buttonVariants({ variant: "primary", size: "sm" }),
                "gap-1.5",
              )}
            >
              {pick(UI.liveOpen)}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Bingkai browser dekoratif */}
        <div className="k-panel-inset overflow-hidden rounded-lg p-1.5">
          <div className="flex items-center gap-2 px-2 py-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border-2 border-border-strong bg-accent" />
            <span className="h-2.5 w-2.5 rounded-sm border-2 border-border-strong bg-surface" />
            <span className="h-2.5 w-2.5 rounded-sm border-2 border-border-strong bg-surface" />
            <span className="ml-2 flex h-5 min-w-0 flex-1 items-center truncate rounded-md border border-border bg-surface px-2 font-mono text-[10px] text-content-muted">
              #/{activeTab.route.replace(/^\//, "")}
            </span>
            <span className="hidden items-center gap-1 font-display text-[10px] font-semibold uppercase tracking-wider text-content-muted sm:inline-flex">
              <Sparkles className="h-3 w-3 text-accent-strong" />
              {pick(UI.liveNote)}
            </span>
          </div>
          <iframe
            key={`${activeTab.id}-${reloadKey}`}
            src={src}
            title={pick(activeTab.label)}
            loading="lazy"
            className="block h-[560px] w-full rounded-md border-2 border-border bg-surface"
          />
        </div>
      </div>
    </section>
  );
}
