import * as React from "react";
import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../../i18n";
import { DOC_SECTIONS, UI } from "../content";
import { DocBlocks } from "./DocBlocks";
import { DocsBreadcrumb } from "./DocsBreadcrumb";
import { DocsPageActions } from "./DocsPageActions";
import { DocsPager } from "./DocsPager";
import { collectHeadings } from "./slug";
import { sectionToMarkdown } from "./markdown";

/**
 * Halaman dokumentasi untuk section berbasis konten (`getting-started`,
 * `tokens`, `theming`, `icons`, `rich-text-editor`, `datatable`, `nextjs`).
 *
 * Parameter route `sectionId` kosong berarti section default
 * (`getting-started`).
 */
export function DocsPage() {
  const { sectionId } = useParams<{ sectionId?: string }>();
  const { pick, lang } = useLanguage();

  const section = sectionId
    ? DOC_SECTIONS.find((item) => item.id === sectionId)
    : DOC_SECTIONS[0];

  const headings = React.useMemo(
    () => (section ? collectHeadings(section.blocks, section.id) : []),
    [section],
  );
  const headingIds = React.useMemo(
    () => Object.fromEntries(headings.map((heading) => [heading.blockIndex, heading.id])),
    [headings],
  );
  const markdown = React.useMemo(
    () => (section ? sectionToMarkdown(section, lang) : ""),
    [section, lang],
  );

  if (!section) {
    return (
      <article className="k-panel flex flex-col gap-4 p-4 md:p-6">
        <DocsBreadcrumb title="404" />
        <h1 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(UI.notFoundTitle)}
        </h1>
        <p className="text-sm text-content-muted">{pick(UI.notFoundDesc)}</p>
        <Link
          to="/docs"
          className="self-start font-display text-sm font-semibold text-accent-strong underline decoration-2 underline-offset-4 hover:text-accent"
        >
          {pick(UI.docsBackToDocs)} →
        </Link>
      </article>
    );
  }

  return (
    <article className="k-panel flex flex-col gap-4 p-4 md:p-6">
      <header className="flex flex-col gap-1.5 border-b-2 border-border pb-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <DocsBreadcrumb title={pick(section.title)} />
          <DocsPageActions markdown={markdown} />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(section.title)}
        </h1>
        <p className="text-sm text-content-muted">{pick(section.description)}</p>
      </header>

      <DocBlocks blocks={section.blocks} headingIds={headingIds} />

      {section.id === "datatable" ? (
        <Link
          to="/preview/transactions"
          className="self-start font-display text-sm font-semibold text-accent-strong underline decoration-2 underline-offset-4 hover:text-accent"
        >
          {pick(UI.openInPreview)} →
        </Link>
      ) : null}

      <DocsPager />
    </article>
  );
}
