import type { Language, Localized } from "../../i18n";
import type { DocBlock, DocSection } from "../content";
import { COMPONENT_DOCS, type ComponentDoc } from "../../views/components/registry";
import { COMPONENT_USAGE } from "../../views/components/usages";

/** Ambil teks sesuai bahasa aktif. */
function localize(value: Localized, lang: Language): string {
  return value[lang];
}

/** Render tabel markdown dari blok tabel docs. */
function tableToMarkdown(
  head: Localized[],
  rows: Localized[][],
  lang: Language,
): string[] {
  const header = `| ${head.map((cell) => localize(cell, lang)).join(" | ")} |`;
  const divider = `| ${head.map(() => "---").join(" | ")} |`;
  const body = rows.map(
    (row) => `| ${row.map((cell) => localize(cell, lang)).join(" | ")} |`,
  );
  return [header, divider, ...body];
}

/** Render satu blok konten docs menjadi potongan markdown. */
function blockToMarkdown(block: DocBlock, lang: Language): string[] {
  switch (block.kind) {
    case "h2":
      return [`## ${localize(block.text, lang)}`];
    case "h3":
      return [`### ${localize(block.text, lang)}`];
    case "p":
      return [localize(block.text, lang)];
    case "list":
      return [block.items.map((item) => `- ${localize(item, lang)}`).join("\n")];
    case "code":
      return [`\`\`\`${block.lang ?? "tsx"}\n${block.code}\n\`\`\``];
    case "table":
      return tableToMarkdown(block.head, block.rows, lang);
    case "callout": {
      const body = localize(block.text, lang)
        .split("\n")
        .map((line) => `> ${line}`)
        .join("\n");
      return [`> **${localize(block.title, lang)}**\n>\n${body}`];
    }
    default:
      return [];
  }
}

/**
 * Konversi satu section docs menjadi Markdown siap tempel untuk AI/editor.
 *
 * @param section Section docs yang akan dikonversi.
 * @param lang Bahasa aktif yang dipakai untuk teks.
 * @returns String Markdown lengkap halaman tersebut.
 */
export function sectionToMarkdown(section: DocSection, lang: Language): string {
  const lines: string[] = [
    `# ${localize(section.title, lang)}`,
    "",
    `> ${localize(section.description, lang)}`,
    "",
  ];

  for (const block of section.blocks) {
    const chunk = blockToMarkdown(block, lang);
    if (chunk.length > 0) {
      lines.push(...chunk, "");
    }
  }

  return `${lines.join("\n").trimEnd()}\n`;
}

/** Kelompokkan komponen dengan urutan grup dan urutan alfabetis per grup. */
function groupComponents(docs: ComponentDoc[]): Array<{ group: string; docs: ComponentDoc[] }> {
  const map = new Map<string, ComponentDoc[]>();
  for (const doc of docs) {
    const list = map.get(doc.group);
    if (list) list.push(doc);
    else map.set(doc.group, [doc]);
  }
  return Array.from(map.entries()).map(([group, groupDocs]) => ({
    group,
    docs: [...groupDocs].sort((a, b) => a.name.localeCompare(b.name)),
  }));
}

/**
 * Konversi halaman referensi Components menjadi Markdown (semua komponen,
 * deskripsi, dan contoh kode pemakaian).
 *
 * @param lang Bahasa aktif yang dipakai untuk teks.
 * @returns String Markdown lengkap halaman Components.
 */
export function componentsToMarkdown(lang: Language): string {
  const lines: string[] = [
    "# Components",
    "",
    `> ${lang === "en" ? "Reference for every Sekar UI component with usage examples." : "Referensi seluruh komponen Sekar UI beserta contoh pemakaian."}`,
    "",
  ];

  for (const { group, docs } of groupComponents(COMPONENT_DOCS)) {
    lines.push(`## ${group}`, "");
    for (const doc of docs) {
      lines.push(`### ${doc.name}`, "", localize(doc.description, lang), "");
      const usage = COMPONENT_USAGE[doc.id];
      if (usage) {
        lines.push("```tsx", usage, "```", "");
      }
    }
  }

  return `${lines.join("\n").trimEnd()}\n`;
}
