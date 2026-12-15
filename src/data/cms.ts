import type { Localized } from "../i18n";

/** Status publikasi artikel CMS. */
export type PostStatus = "published" | "draft" | "scheduled";

/** Kategori artikel (dipakai di CMS & filter posts). */
export interface CmsCategory {
  id: string;
  name: Localized;
  slug: string;
  description: Localized;
  /** Index signature agar kompatibel dengan DataTable generik. */
  [key: string]: unknown;
}

/** Artikel blog dengan konten HTML dwibahasa. */
export interface CmsPost {
  id: string;
  title: Localized;
  slug: string;
  excerpt: Localized;
  content: Localized;
  author: string;
  categoryId: string;
  status: PostStatus;
  views: number;
  updatedAt: string;
  /** Index signature agar kompatibel dengan DataTable generik. */
  [key: string]: unknown;
}

/** Tipe file pada media library. */
export type MediaKind = "image" | "document" | "video";

/** Item media library demo. */
export interface CmsMedia {
  id: string;
  name: string;
  kind: MediaKind;
  sizeKb: number;
  url: string;
  createdAt: string;
  /** Index signature agar kompatibel dengan DataTable generik. */
  [key: string]: unknown;
}

/** Urutan status yang dipakai filter/tab CMS. */
export const POST_STATUSES: PostStatus[] = ["published", "draft", "scheduled"];

export const CATEGORIES: CmsCategory[] = [
  {
    id: "cat-design",
    name: { id: "Design System", en: "Design System" },
    slug: "design-system",
    description: {
      id: "Artikel tentang token, komponen, dan konsistensi visual.",
      en: "Articles about tokens, components, and visual consistency.",
    },
  },
  {
    id: "cat-engineering",
    name: { id: "Engineering", en: "Engineering" },
    slug: "engineering",
    description: {
      id: "Catatan implementasi, arsitektur, dan performa.",
      en: "Implementation notes, architecture, and performance.",
    },
  },
  {
    id: "cat-product",
    name: { id: "Product", en: "Product" },
    slug: "product",
    description: {
      id: "Update fitur, roadmap, dan cerita di balik produk.",
      en: "Feature updates, roadmap, and product stories.",
    },
  },
  {
    id: "cat-tutorial",
    name: { id: "Tutorial", en: "Tutorial" },
    slug: "tutorial",
    description: {
      id: "Panduan langkah demi langkah memakai Sekar UI.",
      en: "Step-by-step guides for using Sekar UI.",
    },
  },
  {
    id: "cat-announcement",
    name: { id: "Announcement", en: "Announcement" },
    slug: "announcement",
    description: {
      id: "Pengumuman rilis dan pembaruan penting.",
      en: "Release announcements and important updates.",
    },
  },
];

const html = (id: string, en: string): Localized => ({ id, en });

export const POSTS: CmsPost[] = [
  {
    id: "post-1",
    title: html(
      "Memperkenalkan Sekar UI 1.1: Rich Text Editor & Tema Otomatis",
      "Introducing Sekar UI 1.1: Rich Text Editor & Automatic Theming",
    ),
    slug: "sekar-ui-1-1-rich-text-editor-tema-otomatis",
    excerpt: html(
      "Editor teks kaya tanpa dependency dan derivasi palet aksen otomatis dari satu warna primary.",
      "A dependency-free rich text editor and automatic accent palette derivation from a single primary color.",
    ),
    content: html(
      `<h2>Editor teks kaya bawaan</h2><p>Mulai versi <strong>1.1</strong>, Sekar UI menyertakan <code>RichTextEditor</code> yang ringan dan konsisten dengan bahasa visual library: border ink, shadow pop, dan radius 10px.</p><ul><li>Toolbar format dasar &amp; heading</li><li>Sanitasi paste baseline</li><li>Gaya konten <code>.k-prose</code> yang bisa dipakai Quill, TinyMCE, maupun Summernote</li></ul><blockquote>Satu package, satu import CSS, dan dashboard CMS siap pakai.</blockquote>`,
      `<h2>Built-in rich text editor</h2><p>Starting in <strong>1.1</strong>, Sekar UI ships a lightweight <code>RichTextEditor</code> that matches the library's visual language: ink borders, pop shadows, and 10px radii.</p><ul><li>Basic formatting &amp; heading toolbar</li><li>Baseline paste sanitization</li><li><code>.k-prose</code> content styles that also work with Quill, TinyMCE, or Summernote</li></ul><blockquote>One package, one CSS import, and a CMS-ready dashboard.</blockquote>`,
    ),
    author: "sofronzz",
    categoryId: "cat-announcement",
    status: "published",
    views: 4820,
    updatedAt: "2026-12-15T08:30:00Z",
  },
  {
    id: "post-2",
    title: html(
      "Panduan cepat menyusun halaman blog dengan DataTable",
      "A quick guide to building a blog admin with DataTable",
    ),
    slug: "panduan-cepat-blog-datatable",
    excerpt: html(
      "Gabungkan DataTable, filter kolom, dan aksi baris untuk mengelola artikel dalam hitungan menit.",
      "Combine DataTable, column filters, and row actions to manage posts in minutes.",
    ),
    content: html(
      `<h2>Filter status &amp; kategori</h2><p>DataTable memungkinkan filter otomatis dari nilai unik kolom. Cukup definisikan <code>filters</code> berisi key kolom.</p><p>Untuk aksi massal, aktifkan <code>selectable</code> lalu kirim <code>toolbarActions</code> berisi tombol yang menerima baris terpilih.</p>`,
      `<h2>Status &amp; category filters</h2><p>DataTable can auto-derive filter options from unique column values — just declare <code>filters</code> with the column keys.</p><p>For bulk actions, enable <code>selectable</code> and pass <code>toolbarActions</code> with buttons that receive the selected rows.</p>`,
    ),
    author: "ayulestari",
    categoryId: "cat-tutorial",
    status: "published",
    views: 2140,
    updatedAt: "2026-12-12T14:10:00Z",
  },
  {
    id: "post-3",
    title: html(
      "Design token: mengapa satu warna aksen lebih baik",
      "Design tokens: why a single accent color works better",
    ),
    slug: "design-token-satu-warna-aksen",
    excerpt: html(
      "Palet cream + ink dengan satu aksen ungu membuat hierarki visual jelas tanpa distraksi.",
      "A cream + ink palette with a single purple accent keeps visual hierarchy clear without distraction.",
    ),
    content: html(
      `<h2>Kontras yang jelas</h2><p>Dengan warna teks ink dan surface putih, satu aksen sudah cukup untuk menandai aksi utama, status aktif, dan fokus keyboard.</p><h3>Token turunan</h3><p>Saat warna primary diganti, <code>SekarProvider</code> menghitung <code>accentStrong</code>, <code>accentAlt</code>, dan <code>accentSoft</code> secara otomatis.</p>`,
      `<h2>Clear contrast</h2><p>With ink text and white surfaces, a single accent is enough to mark primary actions, active states, and keyboard focus.</p><h3>Derived tokens</h3><p>When the primary color changes, <code>SekarProvider</code> computes <code>accentStrong</code>, <code>accentAlt</code>, and <code>accentSoft</code> automatically.</p>`,
    ),
    author: "sofronzz",
    categoryId: "cat-design",
    status: "published",
    views: 1890,
    updatedAt: "2026-12-10T09:45:00Z",
  },
  {
    id: "post-4",
    title: html(
      "Panduan migrasi dari komponen internal ke package publik",
      "Migrating from internal packages to the public npm package",
    ),
    slug: "migrasi-komponen-internal-ke-package-publik",
    excerpt: html(
      "Satu package publik menggantikan empat package internal: komponen, ikon, token, dan surface.",
      "One public package replaces four internal packages: components, icons, tokens, and surfaces.",
    ),
    content: html(
      `<h2>Sebelum</h2><pre><code>import { Button } from "@sekar/react";
import { Plus } from "@sekar/icons";</code></pre><h2>Sesudah</h2><pre><code>import { Button, Plus } from "@sofronzz/sekar-ui";</code></pre><p>Semua komponen, ikon, helper, dan provider kini berasal dari satu entry.</p>`,
      `<h2>Before</h2><pre><code>import { Button } from "@sekar/react";
import { Plus } from "@sekar/icons";</code></pre><h2>After</h2><pre><code>import { Button, Plus } from "@sofronzz/sekar-ui";</code></pre><p>All components, icons, helpers, and providers now come from one entry.</p>`,
    ),
    author: "budi",
    categoryId: "cat-engineering",
    status: "draft",
    views: 0,
    updatedAt: "2026-12-14T16:20:00Z",
  },
  {
    id: "post-5",
    title: html(
      "Roadmap 2027: template dashboard dan komponen lanjutan",
      "2027 roadmap: dashboard templates and advanced components",
    ),
    slug: "roadmap-2027-template-dashboard",
    excerpt: html(
      "Rencana berikutnya mencakup template halaman, kalender, dan komponen kanban.",
      "Upcoming plans include page templates, calendar, and kanban components.",
    ),
    content: html(
      `<h2>Template halaman</h2><p>Kami akan merilis paket template dashboard yang bisa disalin langsung ke proyek consumer.</p><h2>Komponen lanjutan</h2><ul><li>Calendar dan DateRangePicker</li><li>Kanban board</li><li>Advanced filter builder</li></ul>`,
      `<h2>Page templates</h2><p>We will release dashboard templates that can be copied directly into consumer projects.</p><h2>Advanced components</h2><ul><li>Calendar and DateRangePicker</li><li>Kanban board</li><li>Advanced filter builder</li></ul>`,
    ),
    author: "sofronzz",
    categoryId: "cat-product",
    status: "scheduled",
    views: 0,
    updatedAt: "2026-12-13T11:00:00Z",
  },
  {
    id: "post-6",
    title: html(
      "Checklist aksesibilitas untuk form dashboard",
      "An accessibility checklist for dashboard forms",
    ),
    slug: "checklist-aksesibilitas-form-dashboard",
    excerpt: html(
      "Label eksplisit, urutan fokus, pesan error, dan target sentuh minimum 40px.",
      "Explicit labels, focus order, error messages, and a minimum 40px touch target.",
    ),
    content: html(
      `<h2>Label dan instruksi</h2><p>Selalu hubungkan <code>Label</code> dan input lewat <code>htmlFor</code>. Hindari placeholder sebagai satu-satunya label.</p><h2>State error</h2><p>Tampilkan pesan error di dekat field, gunakan <code>aria-describedby</code>, dan jangan hanya mengandalkan warna.</p>`,
      `<h2>Labels and instructions</h2><p>Always connect <code>Label</code> and inputs with <code>htmlFor</code>. Never rely on placeholders alone.</p><h2>Error states</h2><p>Show error messages near the field, use <code>aria-describedby</code>, and never rely on color alone.</p>`,
    ),
    author: "citra",
    categoryId: "cat-design",
    status: "draft",
    views: 0,
    updatedAt: "2026-12-11T10:30:00Z",
  },
];

export const MEDIA: CmsMedia[] = [
  { id: "med-1", name: "dashboard-hero.png", kind: "image", sizeKb: 284, url: "/media/dashboard-hero.png", createdAt: "2026-12-15T07:40:00Z" },
  { id: "med-2", name: "editor-toolbar.png", kind: "image", sizeKb: 196, url: "/media/editor-toolbar.png", createdAt: "2026-12-14T15:12:00Z" },
  { id: "med-3", name: "theme-playground.png", kind: "image", sizeKb: 242, url: "/media/theme-playground.png", createdAt: "2026-12-14T13:05:00Z" },
  { id: "med-4", name: "brand-guideline.pdf", kind: "document", sizeKb: 1280, url: "/media/brand-guideline.pdf", createdAt: "2026-12-12T09:20:00Z" },
  { id: "med-5", name: "onboarding-deck.pdf", kind: "document", sizeKb: 860, url: "/media/onboarding-deck.pdf", createdAt: "2026-12-10T11:45:00Z" },
  { id: "med-6", name: "release-1-1.mp4", kind: "video", sizeKb: 5240, url: "/media/release-1-1.mp4", createdAt: "2026-12-09T17:00:00Z" },
  { id: "med-7", name: "cms-posts.png", kind: "image", sizeKb: 310, url: "/media/cms-posts.png", createdAt: "2026-12-08T08:15:00Z" },
  { id: "med-8", name: "logo-mark.svg", kind: "image", sizeKb: 12, url: "/media/logo-mark.svg", createdAt: "2026-12-05T10:00:00Z" },
];

/** Cari post berdasarkan ID. */
export function findPost(id?: string): CmsPost | undefined {
  return POSTS.find((post) => post.id === id);
}

/** Cari kategori berdasarkan ID. */
export function findCategory(id: string): CmsCategory | undefined {
  return CATEGORIES.find((category) => category.id === id);
}
