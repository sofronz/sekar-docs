import { Link } from "react-router-dom";
import { ChevronRight } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { UI } from "../content";

/** Breadcrumb halaman docs: `Docs / <judul halaman>`. */
export function DocsBreadcrumb({ title }: { title: string }) {
  const { pick } = useLanguage();
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-content-muted">
      <Link
        to="/docs"
        className="transition-colors hover:text-content focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
      >
        {pick(UI.navDocs)}
      </Link>
      <ChevronRight aria-hidden className="h-3.5 w-3.5" />
      <span className="font-semibold text-content">{title}</span>
    </nav>
  );
}
