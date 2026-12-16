import { Link, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight, cn } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { DOC_NAV, UI, type DocNavEntry } from "../content";

/** Kartu tautan ke halaman sebelumnya/berikutnya. */
function PagerLink({ item, dir }: { item: DocNavEntry; dir: "prev" | "next" }) {
  const { pick } = useLanguage();
  const isPrev = dir === "prev";
  return (
    <Link
      to={item.to}
      className={cn(
        "group flex flex-col gap-1 rounded-lg border-2 border-border bg-surface p-3 shadow-pop-sm transition-colors hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong",
        isPrev ? "text-left" : "text-right sm:col-start-2",
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-1 font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted",
          isPrev ? "flex-row" : "flex-row-reverse",
        )}
      >
        {isPrev ? <ChevronLeft className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
        {isPrev ? pick(UI.docsPrevious) : pick(UI.docsNext)}
      </span>
      <span className="font-display text-sm font-semibold text-content group-hover:text-accent-strong">
        {pick(item.title)}
      </span>
    </Link>
  );
}

/**
 * Navigasi Previous / Next di bagian bawah halaman docs, mengikuti urutan
 * `DOC_NAV`. Tidak dirender bila path saat ini tidak terdaftar di nav.
 */
export function DocsPager() {
  const { pick } = useLanguage();
  const { pathname } = useLocation();
  const currentIndex = DOC_NAV.findIndex((item) => item.to === pathname);
  if (currentIndex < 0) return null;

  const prev = currentIndex > 0 ? DOC_NAV[currentIndex - 1] : null;
  const next = currentIndex < DOC_NAV.length - 1 ? DOC_NAV[currentIndex + 1] : null;
  if (!prev && !next) return null;

  return (
    <nav
      aria-label={pick(UI.docsNavAria)}
      className="mt-2 grid gap-3 border-t-2 border-border pt-4 sm:grid-cols-2"
    >
      {prev ? <PagerLink item={prev} dir="prev" /> : null}
      {next ? <PagerLink item={next} dir="next" /> : null}
    </nav>
  );
}
