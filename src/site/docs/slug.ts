import type { Localized } from "../../i18n";
import type { DocBlock } from "../content";

/**
 * Ubah teks menjadi slug yang aman dipakai sebagai `id` HTML.
 *
 * Slug selalu dihitung dari teks bahasa Inggris agar `id` stabil saat bahasa
 * aktif diganti.
 *
 * @param text Teks judul.
 * @returns Slug huruf kecil dipisah tanda hubung.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Satu heading yang terdaftar beserta indeks bloknya. */
export interface CollectedHeading {
  /** `id` elemen heading tujuan. */
  id: string;
  /** Judul yang ditampilkan (dwibahasa). */
  title: Localized;
  /** Kedalaman heading (2 untuk h2, 3 untuk h3). */
  depth: 2 | 3;
  /** Indeks blok di array `DocBlock`, dipakai untuk menyuntik `id` saat render. */
  blockIndex: number;
}

/**
 * Kumpulkan seluruh heading (`h2`/`h3`) dari daftar blok docs.
 *
 * Setiap `id` diberi prefix section agar unik lintas halaman, dan heading
 * dengan teks sama dalam satu halaman diberi suffix angka.
 *
 * @param blocks Daftar blok konten section.
 * @param prefix Prefix unik (biasanya id section).
 * @returns Heading berurutan sesuai posisi blok.
 */
export function collectHeadings(blocks: DocBlock[], prefix: string): CollectedHeading[] {
  const seen = new Map<string, number>();
  const headings: CollectedHeading[] = [];

  blocks.forEach((block, blockIndex) => {
    if (block.kind !== "h2" && block.kind !== "h3") return;
    const base = `${prefix}-${slugify(block.text.en)}`;
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    headings.push({
      blockIndex,
      id,
      title: block.text,
      depth: block.kind === "h2" ? 2 : 3,
    });
  });

  return headings;
}
