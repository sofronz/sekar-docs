# Plan: CMS Preview + Rich Text Editor + Theme Playground (Sekar UI & Preview)

## 1. Ringkasan & Pendekatan Teknis

Tiga deliverable yang saling terkait:

| Deliverable | Lokasi | Inti |
| --- | --- | --- |
| **Rich Text Editor & content styling** | Library `sekar-ui` | Komponen `RichTextEditor` (custom, tanpa dependency berat) + CSS `.k-prose`/`.k-editor-content` yang bisa dipakai editor mana pun, plus adapter styling untuk **Quill**, **TinyMCE**, **Summernote** |
| **Theme Playground (ganti primary color)** | Preview dashboard (`/preview/theme`) | UI untuk mengubah warna primary/aksen, radius, dll lalu melihat seluruh komponen berubah live; didukung otomatisasi derivasi palet aksen di `SekarProvider` |
| **CMS Management preview (blog)** | Preview dashboard (`/preview/cms/*`) | Halaman Posts (list + editor artikel), Categories, Media — showcase dashboard CMS memakai DataTable, Dialog, Select, RichTextEditor |

**Pendekatan penting:**
- **Editor: tidak membundel Quill/TinyMCE/Summernote.** Library memakai pendekatan yang sama dengan `DateInput`/`TimeInput`/`Combobox` — komponen custom sendiri (`contenteditable` + toolbar) tanpa dependency eksternal. Untuk pemakai yang sudah memakai Quill/TinyMCE/Summernote, library menyediakan **CSS tematik** agar tampilan konten & chrome editor mengikuti token Sekar (via class wrapper `.k-editor-quill`, `.k-editor-tinymce`, `.k-editor-summernote` + `.k-editor-content`). Ini menghindari bundle membengkak untuk consumer yang tidak butuh editor.
- **Theme system: auto-derive palet aksen.** Saat ini `SekarProvider` hanya mengganti `--k-color-accent`; token turunan (`accentStrong`, `accentAlt`, `accentSoft`, `ring`, `switchOnBg`, `accentHover`, `accentText`) tetap nilai default ungu. Ditambahkan helper derivasi warna di library: cukup kirim `accent` dan token turunannya dihitung otomatis (mix dengan white/black/surface + kontras teks via luminance). Ini membuat "ganti warna primary" benar-benar konsisten di semua komponen.
- **CMS preview bersifat demo front-end** (mock data lokal, tanpa backend); cukup meyakinkan secara visual & interaktif.
- **Preview app tetap konsumsi package npm `@sofronzz/sekar-ui`.** Selama pengembangan library baru, preview sementara diarahkan ke `file:../sekar-ui/packages/ui` (hasil build), lalu dikembalikan ke `^1.1.0` setelah user publish. (Lihat Risiko #1.)

## 2. Daftar File Terdampak

### A. Library `../sekar-ui` (boleh diedit)

**Baru**

| File | Tanggung jawab |
| --- | --- |
| `packages/react/src/components/rich-text-editor/rich-text-editor.tsx` | Komponen `RichTextEditor`: toolbar (Bold, Italic, Underline, Strikethrough, H2, H3, Bullet/Numbered list, Quote, Code, Link, Clear formatting, Undo/Redo) + area `contenteditable`; controlled/uncontrolled (`value`, `defaultValue`, `onChange`, `placeholder`, `disabled`, `minHeight`, `className`); sinkronisasi caret yang aman |
| `packages/surface/src/prose.css` | Styling konten kaya: `.k-prose` / `.k-editor-content` (heading, p, ul/ol, blockquote, code/pre, a, img, table, hr) + adapter `.k-editor-quill .ql-editor`, `.k-editor-tinymce .mce-content-body`, `.k-editor-summernote .note-editable` memakai token Sekar |
| `packages/ui/src/color.ts` | Utility warna murni: parse hex/rgb, mix, luminance, pilih teks kontras (`deriveAccentTokens`, `createSekarTheme`) |
| `packages/ui/src/color.test.ts` | Unit test derivasi warna & kontras |

**Diubah**

| File | Perubahan |
| --- | --- |
| `packages/icons/src/icons.tsx` | Tambah ikon editor & CMS: `Bold`, `Italic`, `Underline`, `Strikethrough`, `List`, `ListOrdered`, `Quote`, `Code`, `Undo`, `Redo`, `Heading2`, `Heading3`, `RemoveFormatting`, `Image`, `Tag` (gaya 24×24 stroke 2 existing) |
| `packages/react/src/index.ts` | Export `RichTextEditor` + tipe `RichTextEditorProps` |
| `packages/surface/src/index.css` | `@import "./prose.css"` |
| `packages/ui/scripts/build-css.mjs` | Tambahkan `prose.css` ke daftar file surface yang di-bundle (saat ini hardcode 3 file) |
| `packages/ui/src/provider.tsx` | Perluas `SekarTheme` (`accentHover`, `ring`, `switchOnBg`, `switchOffBg`, `switchThumb`) + derivasi otomatis token aksen saat `accent` diberikan tanpa override eksplisit; `themeToCssVars` menyertakan hasil derivasi |
| `packages/ui/src/index.ts` | Export `createSekarTheme`, `deriveAccentTokens` (opsional untuk consumer) |
| `packages/ui/package.json` | Bump versi `1.0.2` → `1.1.0` |
| `README.md`, `packages/ui/README.md`, `docs/components.md`, `docs/design-tokens.md`, `CHANGELOG.md` | Dokumentasi komponen baru, editor, theming auto-derive, changelog 1.1.0 |
| `docs/rich-text-editor.md` (baru) | Panduan pemakaian editor bawaan + integrasi Quill/TinyMCE/Summernote |

### B. Preview app `sekar-preview`

**Baru**

| File | Tanggung jawab |
| --- | --- |
| `src/data/cms.ts` | Mock data CMS: `POSTS`, `CATEGORIES`, `MEDIA` + tipe; data dwibahasa untuk konten artikel |
| `src/views/cms/Posts.tsx` | Daftar artikel: metric cards, DataTable (judul, penulis, kategori, status draft/published/scheduled, views, tanggal), filter status/kategori, aksi baris (edit, lihat, hapus), tombol "Tulis artikel" |
| `src/views/cms/PostEditor.tsx` | Form editor artikel: judul, slug, excerpt, kategori, status, `RichTextEditor` konten, panel SEO/preview, tombol simpan draft & publish, toast, route `new` & `:id` |
| `src/views/cms/Categories.tsx` | CRUD kategori sederhana dengan DataTable + Dialog tambah/edit + toast |
| `src/views/cms/Media.tsx` | Grid media library (tile mock, copy URL, filter tipe, tombol upload → toast) |
| `src/views/ThemePlayground.tsx` | Playground tema: pilihan preset warna primary + color picker custom, slider radius, pilihan font; preview live (Button, Badge, Card, MetricCard, Input, Tabs, Alert, DataTable kecil, editor) via `SekarProvider`; reset; snippet kode `theme` copyable |
| `src/site/docs` section `rich-text-editor` (konten di `src/site/content.ts`) | Dokumentasi publik editor + integrasi Quill/TinyMCE/Summernote + link playground |

**Diubah**

| File | Perubahan |
| --- | --- |
| `src/dashboard/Shell.tsx` | Lazy import view baru; menu sidebar **CMS** (dropdown: Posts, Categories, Media) + item **Theme**; route `/preview/cms`, `/preview/cms/posts`, `/preview/cms/posts/new`, `/preview/cms/posts/:id`, `/preview/cms/categories`, `/preview/cms/media`, `/preview/theme`; tambahkan juga ke menu mobile |
| `src/i18n.tsx` | Key dwibahasa untuk seluruh label CMS, editor, dan theme playground |
| `src/views/components/registry.tsx` | Demo `RichTextEditor` di daftar komponen (grup Kontrol) |
| `src/views/components/usages.ts` | Snippet `rich-text-editor` (dan snippet integrasi Quill/TinyMCE/Summernote) |
| `src/site/content.ts` | Tambah section docs `rich-text-editor`, update section `theming` (auto-derive primary), update `DOC_NAV`; update fitur landing bila perlu |
| `src/data/data.test.ts` | Tambah test validasi data CMS (ID unik, status valid, slug unik) |
| `src/App.smoke.test.tsx` | Smoke test route `/preview/cms`, `/preview/cms/posts/new`, `/preview/theme` |
| `scripts/capture-screenshots.mjs` | Tambah shot CMS (posts, editor) dan theme playground |
| `package.json` | Sementara arahkan ke `file:../sekar-ui/packages/ui` selama dev; kembali ke `^1.1.0` setelah publish |
| `src/site/screenshots.ts`, `PreviewGallery.tsx` (opsional) | Tambah kartu galeri CMS & Theme setelah screenshot baru tersedia |

## 3. Langkah Eksekusi Detail (Bernomor)

### Tahap 1 — Library `sekar-ui`
1. Tambah ikon editor & CMS di `packages/icons/src/icons.tsx` mengikuti pola ikon existing (stroke 2, 24×24, currentColor).
2. Tulis `packages/ui/src/color.ts` (parse hex 3/6 & rgb, mix, luminance, derivasi token aksen, `createSekarTheme`) + `color.test.ts`.
3. Perluas `packages/ui/src/provider.tsx`: tambah key tema baru, panggil derivasi saat `accent` ada (tanpa menimpa field yang dikirim eksplisit), update `themeToCssVars`. Export helper dari `packages/ui/src/index.ts`.
4. Tulis `RichTextEditor` (`packages/react/src/components/rich-text-editor/rich-text-editor.tsx`): toolbar button styled Sekar, `document.execCommand` (dengan fallback `document.execCommand` — didukung luas untuk editing; dipilih demi kesederhanaan & tanpa dependency) atau Selection/Range API untuk heading/format; implementasi controlled/uncontrolled, prevent default pada `Ctrl+B/I/U`, `onPaste` bersihkan atribut berbahaya (script/style/on*), aria-label & aria-pressed di tombol. Export dari `packages/react/src/index.ts`.
5. Tulis `packages/surface/src/prose.css` (konten `.k-prose` / `.k-editor-content` + adapter Quill/TinyMCE/Summernote), import di `surface/src/index.css`, dan daftarkan di `packages/ui/scripts/build-css.mjs`.
6. Update dokumentasi library (`README.md`, `packages/ui/README.md`, `docs/*`, `CHANGELOG.md`) + bump versi `1.1.0`.
7. Jalankan `bun run tokens:build`, `bun run typecheck`, `bun run test`, `bun run build` di `../sekar-ui` (root repo). Verifikasi `dist/index.d.ts` memuat `RichTextEditor` dan `styles.css` memuat `.k-prose`.

### Tahap 2 — Preview app
8. Arahkan `sekar-preview/package.json` sementara ke `file:../sekar-ui/packages/ui` + `bun install`, pastikan preview bisa import `RichTextEditor` & helper tema baru.
9. Buat `src/data/cms.ts` + test data; tambah i18n keys (`cms.*`, `theme.*`).
10. Bangun `ThemePlayground.tsx`: state `theme` (`accent`, `radius`, `fontDisplay`/`fontBody` opsional), `SekarProvider theme={theme}` membungkus konten halaman (atau seluruh app lewat route-level wrapper — dipilih membungkus konten playground + preview panel dengan `themeToCssVars` di container agar tidak mengganggu sidebar), preset palette, color input, slider radius, reset, `CodeBlock` snippet.
11. Bangun halaman CMS berurutan: `Categories.tsx` → `Posts.tsx` → `PostEditor.tsx` (pakai `RichTextEditor`) → `Media.tsx`. Gunakan pola existing (Card/MetricCard/DataTable/Dialog/Select/Toast) dan `useLanguage`.
12. Integrasikan routing & sidebar di `Shell.tsx` (grup CMS + Theme, versi desktop & mobile dropdown) dan update `registry.tsx` + `usages.ts`.
13. Update docs site `src/site/content.ts` (section editor + theming) dan smoke test; update `capture-screenshots.mjs`.
14. Jalankan validasi preview: `bun run typecheck`, `bun test`, `bun run build`.

### Tahap 3 — Finalisasi dependency
15. Setelah user publish `@sofronzz/sekar-ui@1.1.0` ke npm, ubah `package.json` preview kembali ke `"@sofronzz/sekar-ui": "^1.1.0"` + `bun install`, lalu jalankan ulang typecheck/test/build.

## 4. Analisis Risiko & Edge Case

1. **⚠️ Alur publish & dependency npm (butuh keputusan)** — preview sudah tidak bergantung ke folder sibling. Fitur baru (`RichTextEditor`, derivasi tema) hanya ada di `1.1.0` setelah publish. Selama dev kita pakai `file:../sekar-ui/packages/ui` (butuh `dist` ter-build). Setelah selesai, perlu **user publish versi baru** agar preview kembali pakai npm. Konfirmasi apakah setuju pakai `file:` sementara.
2. **Editor `contenteditable` & sinkronisasi state** — React tidak boleh menimpa `innerHTML` di setiap `onChange` (kursor melompat). Solusi: tulis `innerHTML` hanya saat `value` eksternal berbeda dari `ref.current.innerHTML` pada effect, dan abaikan render loop saat perubahan berasal dari dalam editor.
3. **XSS / sanitasi HTML** — `RichTextEditor` menghasilkan HTML. Sanitasi `onPaste` hanya baseline (hapus `<script>`, atribut `on*`, `javascript:` URL). Consumer tetap harus sanitize di server saat menyimpan/menampilkan konten. Didokumentasikan jelas di docs.
4. **Konsistensi keyboard & aksesibilitas** — tombol toolbar wajib `type="button"`, `aria-label`, `aria-pressed`; jangan menelan shortcut browser di luar fokus editor; `role="textbox"` + `aria-multiline`.
5. **Highlight toolbar state** — pemakaian `document.execCommand` deprecated tapi masih didukung semua browser utama & paling praktis tanpa dependency. State aktif tombol (bold/italic) bisa memakai `document.queryCommandState`. Jangan panggil saat editor tak fokus.
6. **Derivasi warna tema** — format input bisa hex 3/6, `rgb()`, atau nilai CSS tak dikenal (mis. `var(...)`/`hsl()`): parser harus fallback aman (tidak menimpa token turunan bila tidak bisa di-parse, atau biarkan override manual menang). Kontras teks aksen dihitung dari luminance relatif; `radius` dalam angka/string tetap seperti perilaku lama. Test wajib mencakup input aneh.
7. **Scope CSS variable & portal** — `SekarProvider` menulis variabel ke `documentElement`, jadi di Theme Playground efeknya global selama halaman aktif (termasuk sidebar) dan di-restore saat unmount. Perlu dipastikan reset `theme` tidak bocor ke route lain (provider unmount cleanup sudah ada di provider existing — verifikasi ulang). Dialog/portal tetap mewarisi tema.
8. **CSS build library hardcode file list** — `build-css.mjs` saat ini membaca 3 file surface eksplisit; kalau `prose.css` tidak didaftarkan, styling tidak masuk `styles.css`. Wajib dicek setelah build.
9. **Ukuran bundle preview** — halaman CMS, Theme Playground, dan demo editor tetap `React.lazy` seperti halaman lain; `RichTextEditor` kecil (tanpa dependency), tidak menambah chunk vendor.
10. **Data CMS mock & i18n** — data artikel dwibahasa bisa menggandakan ukuran mock; cukup 6–8 post contoh. Pastikan semua label UI memakai `t()`/`pick()` dan tidak hardcode bahasa.
11. **Kompatibilitas API** — perubahan `SekarTheme`/`themeToCssVars` bersifat aditif; token lama tetap, derivasi hanya mengisi field turunan yang tidak dikirim eksplisit. Tidak boleh memecahkan test theming existing (`provider.test.ts`).
12. **Menambah komponen ke registry preview** — `COMPONENT_DOCS` versi library baru harus sinkron dengan `usages.ts`; `RichTextEditor` demo membutuhkan `TooltipProvider`/`ToastProvider` (sudah ada di root `App.tsx`).
