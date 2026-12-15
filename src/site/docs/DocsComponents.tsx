import * as React from "react";
import { Link } from "react-router-dom";
import { Search } from "@sofronzz/sekar-ui";
import { Input } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { COMPONENT_DOCS, type ComponentDoc } from "../../views/components/registry";
import { COMPONENT_USAGE } from "../../views/components/usages";
import { UI } from "../content";
import { CodeBlock } from "../components/CodeBlock";

/** Kelompokkan dokumen komponen dengan urutan group sesuai registry. */
function groupDocs(docs: ComponentDoc[]): Array<{ group: string; docs: ComponentDoc[] }> {
  const map = new Map<string, ComponentDoc[]>();
  for (const doc of docs) {
    const list = map.get(doc.group);
    if (list) list.push(doc);
    else map.set(doc.group, [doc]);
  }
  return Array.from(map.entries()).map(([group, groupDocs]) => ({ group, docs: groupDocs }));
}

/**
 * Halaman referensi komponen publik di docs.
 *
 * Memakai ulang registry demo & contoh kode dari preview dashboard, dengan
 * fitur pencarian nama/deskripsi dan lompatan cepat per grup.
 */
export function DocsComponents() {
  const { t, pick } = useLanguage();
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return COMPONENT_DOCS;
    return COMPONENT_DOCS.filter(
      (doc) =>
        doc.name.toLowerCase().includes(needle) ||
        doc.description.id.toLowerCase().includes(needle) ||
        doc.description.en.toLowerCase().includes(needle) ||
        doc.group.toLowerCase().includes(needle),
    );
  }, [query]);

  const groups = React.useMemo(() => groupDocs(filtered), [filtered]);

  const scrollTo = (id: string) => {
    document
      .getElementById(`docs-component-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="k-panel flex flex-col gap-3 p-4 md:p-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold tracking-tight text-content md:text-2xl">
            {pick(UI.navDocs)} · Components
          </h1>
          <p className="text-sm text-content-muted">
            {t("components.subtitle", { count: COMPONENT_DOCS.length })}
          </p>
        </div>

        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-content-muted" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={pick(UI.searchComponents)}
            aria-label={pick(UI.searchComponents)}
            className="pl-9"
          />
        </div>

        {/* Daftar lompat cepat per grup */}
        <div className="flex flex-col gap-2">
          {groups.map(({ group, docs }) => (
            <div key={group} className="flex flex-wrap items-center gap-1.5">
              <span className="w-20 shrink-0 font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
                {t(`group.${group}` as "group.Layout")}
              </span>
              {docs.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => scrollTo(doc.id)}
                  className="rounded-md border-2 border-border bg-surface-alt px-2 py-1 font-display text-xs font-semibold text-content transition-colors hover:border-border-strong hover:bg-accent-soft focus-visible:outline-none"
                >
                  {doc.name}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="k-panel p-6 text-center text-sm text-content-muted">
          {pick(UI.noComponents)}
        </div>
      ) : null}

      {groups.map(({ group, docs }) => (
        <section key={group} className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-lg font-bold text-content">
              {t(`group.${group}` as "group.Layout")}
            </h2>
            <span className="text-xs text-content-muted">
              {t("components.count", { count: docs.length })}
            </span>
          </div>

          {docs.map((doc) => {
            const Demo = doc.demo;
            const usage = COMPONENT_USAGE[doc.id];
            return (
              <article
                key={doc.id}
                id={`docs-component-${doc.id}`}
                className="k-panel flex scroll-mt-24 flex-col gap-3 p-4 md:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-content">
                      {doc.name}
                    </h3>
                    <p className="text-sm text-content-muted">{pick(doc.description)}</p>
                  </div>
                  <Link
                    to={`/preview/components/${doc.id}`}
                    className="shrink-0 font-display text-xs font-semibold text-accent-strong underline decoration-2 underline-offset-4 hover:text-accent"
                  >
                    {pick(UI.openInPreview)} →
                  </Link>
                </div>

                <div className="k-panel-alt p-4 md:p-6">
                  <Demo />
                </div>

                {usage ? <CodeBlock code={usage} lang="tsx" /> : null}
              </article>
            );
          })}
        </section>
      ))}
    </div>
  );
}
