import { NavLink, Outlet } from "react-router-dom";
import { cn } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { DOC_NAV, UI } from "../content";

/**
 * Layout dokumentasi: header, sidebar navigasi (sticky di desktop, scroll
 * horizontal di mobile), dan area konten lewat `<Outlet />`.
 */
export function DocsLayout() {
  const { pick } = useLanguage();

  return (
    <div className="flex flex-col gap-4">
      <div className="k-panel flex flex-col gap-1 p-4 md:p-5">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(UI.docsEyebrow)}
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-content">
          {pick(UI.docsTitle)}
        </h1>
        <p className="text-sm text-content-muted">{pick(UI.docsSubtitle)}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[230px_minmax(0,1fr)] lg:items-start">
        <nav
          aria-label="Navigasi dokumentasi"
          className="k-panel flex gap-1 overflow-x-auto p-2 lg:sticky lg:top-20 lg:flex-col lg:overflow-visible"
        >
          {DOC_NAV.map((item) => (
            <NavLink
              key={item.id}
              to={item.to}
              end={item.to === "/docs"}
              className={({ isActive }) =>
                cn(
                  "flex h-9 shrink-0 items-center rounded-md border-2 px-3 font-display text-sm font-semibold transition-colors focus-visible:outline-none",
                  isActive
                    ? "border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm"
                    : "border-transparent text-content-muted hover:bg-surface-alt hover:text-content",
                )
              }
            >
              {pick(item.title)}
            </NavLink>
          ))}
        </nav>

        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
