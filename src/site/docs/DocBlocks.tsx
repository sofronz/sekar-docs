import { Link } from "react-router-dom";
import { Alert, CodeBlock, LinkIcon } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import type { DocBlock } from "../content";
import { UI } from "../content";

/**
 * Tautan anchor kecil di samping heading docs.
 *
 * Memperbarui hash route (`#/docs/<section>#<id>`) lalu menggulir ke heading
 * tanpa mengubah pathname.
 */
function HeadingAnchor({ id }: { id: string }) {
  const { pick } = useLanguage();
  return (
    <Link
      to={{ hash: `#${id}` }}
      onClick={(event) => {
        event.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      aria-label={pick(UI.docsAnchorAria)}
      className="inline-flex text-content-muted opacity-0 transition-opacity hover:text-accent-strong focus-visible:opacity-100 focus-visible:outline-none group-hover:opacity-100"
    >
      <LinkIcon className="h-4 w-4" />
    </Link>
  );
}

/**
 * Renderer generik untuk blok konten dokumentasi (`DocBlock`).
 *
 * Memisahkan struktur konten (data dwibahasa di `content.ts`) dari detail
 * tampilan sehingga penambahan section docs cukup mengubah data.
 *
 * @param props.blocks Daftar blok konten section.
 * @param props.headingIds Peta `indeks blok -> id heading` (dari
 *   `collectHeadings`) agar heading mendapat `id` yang sama dengan daftar TOC.
 */
export function DocBlocks({
  blocks,
  headingIds = {},
}: {
  blocks: DocBlock[];
  headingIds?: Record<number, string>;
}) {
  const { pick } = useLanguage();

  return (
    <div className="flex flex-col gap-4">
      {blocks.map((block, index) => {
        switch (block.kind) {
          case "h2":
          case "h3": {
            const id = headingIds[index];
            const Heading = block.kind === "h2" ? "h2" : "h3";
            return (
              <Heading
                key={index}
                className={
                  block.kind === "h2"
                    ? "group mt-2 flex scroll-mt-24 items-center gap-2 font-display text-lg font-bold tracking-tight text-content"
                    : "group flex scroll-mt-24 items-center gap-2 font-display text-base font-bold tracking-tight text-content"
                }
              >
                <span id={id} className="scroll-mt-24">
                  {pick(block.text)}
                </span>
                {id ? <HeadingAnchor id={id} /> : null}
              </Heading>
            );
          }
          case "p":
            return (
              <p key={index} className="text-sm leading-relaxed text-content-muted">
                {pick(block.text)}
              </p>
            );
          case "code":
            return (
              <CodeBlock
                key={index}
                code={block.code}
                lang={block.lang}
                labels={{
                  copy: pick(UI.copy),
                  copied: pick(UI.copied),
                  copyAria: pick(UI.copyAria),
                }}
              />
            );
          case "list":
            return (
              <ul
                key={index}
                className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-content-muted"
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="leading-relaxed">
                    {pick(item)}
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div
                key={index}
                className="overflow-x-auto rounded-lg border-2 border-border-strong shadow-pop-sm"
              >
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-surface-alt">
                      {block.head.map((cell, cellIndex) => (
                        <th
                          key={cellIndex}
                          scope="col"
                          className="border-b-2 border-border-strong px-3 py-2 font-display text-xs font-bold uppercase tracking-wider text-content"
                        >
                          {pick(cell)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="odd:bg-surface even:bg-surface-alt/40">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="border-b border-border px-3 py-2 align-top font-mono text-xs text-content last:border-b-0"
                          >
                            {pick(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "callout":
            return (
              <Alert key={index} variant={block.tone ?? "info"} title={pick(block.title)}>
                {pick(block.text)}
              </Alert>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
