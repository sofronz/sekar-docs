import { InformationAlert } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import type { DocBlock } from "../content";
import { CodeBlock } from "../components/CodeBlock";

/**
 * Renderer generik untuk blok konten dokumentasi (`DocBlock`).
 *
 * Memisahkan struktur konten (data dwibahasa di `content.ts`) dari detail
 * tampilan sehingga penambahan section docs cukup mengubah data.
 */
export function DocBlocks({ blocks }: { blocks: DocBlock[] }) {
  const { pick } = useLanguage();

  return (
    <div className="flex flex-col gap-4">
      {blocks.map((block, index) => {
        switch (block.kind) {
          case "h2":
            return (
              <h2
                key={index}
                className="mt-2 font-display text-lg font-bold tracking-tight text-content"
              >
                {pick(block.text)}
              </h2>
            );
          case "p":
            return (
              <p key={index} className="text-sm leading-relaxed text-content-muted">
                {pick(block.text)}
              </p>
            );
          case "code":
            return <CodeBlock key={index} code={block.code} lang={block.lang} />;
          case "list":
            return (
              <ul key={index} className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-content-muted">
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
              <InformationAlert
                key={index}
                tone={block.tone ?? "info"}
                title={pick(block.title)}
              >
                {pick(block.text)}
              </InformationAlert>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
