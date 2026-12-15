import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../../i18n";
import { DOC_SECTIONS, UI } from "../content";
import { DocBlocks } from "./DocBlocks";
import { NotFoundPage } from "../SiteLayout";

/**
 * Halaman dokumentasi untuk section berbasis konten (`getting-started`,
 * `tokens`, `theming`, `icons`, `datatable`, `nextjs`).
 *
 * Parameter route `sectionId` kosong berarti section default
 * (`getting-started`).
 */
export function DocsPage() {
  const { sectionId } = useParams<{ sectionId?: string }>();
  const { pick } = useLanguage();

  const section = sectionId
    ? DOC_SECTIONS.find((item) => item.id === sectionId)
    : DOC_SECTIONS[0];

  if (!section) return <NotFoundPage />;

  return (
    <article className="k-panel flex flex-col gap-4 p-4 md:p-6">
      <header className="flex flex-col gap-1 border-b-2 border-border pb-4">
        <h1 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(section.title)}
        </h1>
        <p className="text-sm text-content-muted">{pick(section.description)}</p>
      </header>

      <DocBlocks blocks={section.blocks} />

      {section.id === "datatable" ? (
        <Link
          to="/preview/transactions"
          className="self-start font-display text-sm font-semibold text-accent-strong underline decoration-2 underline-offset-4 hover:text-accent"
        >
          {pick(UI.openInPreview)} →
        </Link>
      ) : null}
    </article>
  );
}
