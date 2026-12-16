# Plan: Tambah Komponen Baru di `@sofronzz/sekar-ui`

## 1. Ringkasan & Pendekatan Teknis

Menambah 5 komponen ke library lokal `../sekar-ui/packages/react`, mengikuti konvensi yang sudah ada (TypeScript strict, `forwardRef`, `cn`, `cva`, `data-slot`, DocBlock Indonesia, tanpa dependency baru):

| Komponen | Inti API | Catatan desain |
| --- | --- | --- |
| **Alert** | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction`; prop `variant?: "info" \| "success" \| "warning" \| "danger"` | Primitive alert komposisiala shadcn (judul/deskripsi/aksi bebas), `role="alert"`, memakai token & gaya panel Sekar (`k-panel-alt`, border kiri status). Berbeda dari `InformationAlert` (sudah ada, tetap dipertahankan) |
| **Accordion** | `Accordion` (`type: "single" \| "multiple"`, `defaultValue`, `value`, `onValueChange`, `collapsible`), `AccordionItem` (`value`), `AccordionTrigger`, `AccordionContent` | Custom accessible tanpa dependency baru: `<button aria-expanded aria-controls>`, `role="region"`, navigasi keyboard ArrowUp/Down/Home/End antar trigger, animasi buka/tutup via CSS grid-rows, gaya `k-panel` + border antar item, chevron internal SVG |
| **Collapsible** | `Collapsible` (`open`, `defaultOpen`, `onOpenChange`), `CollapsibleTrigger`, `CollapsibleContent` | Disclosure generik controlled/uncontrolled, `aria-expanded`/`aria-controls`, konten bisa diisi komponen Sekar apa pun |
| **Carousel** | `Carousel` (root + context), `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `CarouselDots` (opsional indikator) | Native scroll-snap (`overflow-x-auto snap-x mandatory`) tanpa dependency; tombol prev/next memakai `Button` Sekar (ukuran ikon) dan disabled di ujung; dukung `labels` (aria prev/next) + `loop` sederhana (wrap ke ujung) opsional; cleanup listener `scroll`/`resize` |
| **Code Block** | Sudah ada (`CodeBlock` + `CodeBlockProps`/`CodeBlockLabels` dari pekerjaan sebelumnya) | Tidak bikin ulang: register ke registry preview + docs agar muncul di halaman referensi, rapikan ekspor/dokumentasi library |

**Preview app:** daftarkan kelima komponen ke `src/views/components/registry.tsx` (demo interaktif) & `src/views/components/usages.ts` (snippet) supaya otomatis muncul di `/preview/components`, `/docs/components`, dan halaman Components. Tidak ada perubahan styling custom — semua memakai komponen/token Sekar.

**Library docs:** tambah entri di `docs/components.md` dan `CHANGELOG.md` (versi `Unreleased`), plus bump versi package? Tidak publish — cukup changelog Unreleased agar user yang memutuskan bump.

**Trade-off:** Accordion/Collapsible/Carousel diimplementasikan custom (bukan menambah `@radix-ui/react-accordion`/`collapsible`/`carousel`) supaya dependency tetap ringan dan konsisten dengan Tabs/ToggleButton/Switch yang juga custom. Konsekuensinya kode aksesibilitas & animasi harus ditulis dan diuji manual.

## 2. Daftar File Terdampak

### A. Library `../sekar-ui`

**Baru**

| File | Tanggung jawab |
| --- | --- |
| `packages/react/src/components/alert/alert.tsx` | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction`, tipe `AlertVariant` |
| `packages/react/src/components/accordion/accordion.tsx` | Accordion single/multiple, context item, trigger/content, keyboard nav, animasi grid |
| `packages/react/src/components/collapsible/collapsible.tsx` | Collapsible root/trigger/content controlled & uncontrolled |
| `packages/react/src/components/carousel/carousel.tsx` | Carousel scroll-snap + prev/next + dots + labels + context |

**Diubah**

| File | Perubahan |
| --- | --- |
| `packages/react/src/index.ts` | Ekspor komponen & tipe baru (`Alert*`, `Accordion*`, `Collapsible*`, `Carousel*`) |
| `docs/components.md` | Dokumentasi singkat API kelima komponen |
| `CHANGELOG.md` | Bagian `Unreleased` → Added komponen baru |
| `packages/ui/dist/*` | Hasil `bun run build` (tokens + tsup + CSS) agar preview memakai versi terbaru (symlink lokal) |

### B. Preview `sekar-preview`

| File | Perubahan |
| --- | --- |
| `src/views/components/registry.tsx` | Tambah demo: `alert`, `accordion`, `collapsible`, `carousel`, `code-block` (grup sesuai kategori existing: Alert → Feedback; Accordion/Collapsible/Carousel/CodeBlock → Layout/Primitive) |
| `src/views/components/usages.ts` | Snippet `COMPONENT_USAGE` untuk kelima komponen |
| `src/i18n.tsx` (opsional) | Key label demo bila perlu (sebagian besar label teks demo bisa dwibahasa lewat `pick`) |
| `src/App.smoke.test.tsx` | Tidak wajib berubah; opsional cek `/docs/components` memuat link komponen baru |

## 3. Langkah Eksekusi Detail (Bernomor)

1. **Alert** — tulis `alert.tsx`: `alertVariants` (cva) untuk tone (border kiri warna status, `k-panel-alt`), `Alert` (`role="alert"`, `data-slot="alert"`), `AlertTitle`, `AlertDescription`, `AlertAction`; ikon status opsional internal (SVG inline, pola sama dengan InformationAlert/Select). Ekspor tipe `AlertVariant`.
2. **Collapsible** — tulis `collapsible.tsx`: context `{ open, toggle, setOpen }`, `Collapsible` mendukung `open`/`defaultOpen`/`onOpenChange`, `CollapsibleTrigger` (`aria-expanded`, `aria-controls`, `type="button"`), `CollapsibleContent` dengan wrapper grid-rows untuk animasi halus + `id` dari `useId`, `hidden` ketika tertutup & tidak `forceMount` (`forceMount` opsional jika dibutuhkan Accordion). Tutup/buka merata juga saat `disabled` di trigger.
3. **Accordion** — tulis `accordion.tsx` memakai ulang logika disclosure (bisa internal helper, tidak perlu export): root context `{ type, value: string[], toggle(value), collapsible }`, item context `{ value, open, triggerId, contentId }`; `AccordionItem` (`k-panel`/list item dengan border pemisah), `AccordionTrigger` (`font-display`, chevron inline berputar saat open, keyboard ArrowUp/Down/Home/End antar trigger), `AccordionContent` (`role="region"`, `aria-labelledby`, animasi grid). `type="single"` default `defaultValue?: string`; `type="multiple"` `defaultValue?: string[]`; callback `onValueChange(value: string | string[])` menyesuaikan tipe. Validasi `collapsible` untuk single (bila false, klik item aktif tidak menutup).
4. **Carousel** — tulis `carousel.tsx`: context berisi `scrollRef`, `canPrev`, `canNext`, `scrollBy(dir)`, `scrollTo(index)`, jumlah item/`current` (dihitung dari posisi scroll). `Carousel` membungkus `role="region" aria-roledescription="carousel"`; `CarouselContent` = track `flex overflow-x-auto snap-x snap-mandatory` (sembunyikan scrollbar via utility library yang ditambahkan di `surface` bila perlu, mis. `.k-no-scrollbar`); `CarouselItem` = `shrink-0 snap-start basis-full` (bisa dioverride `basis-1/2`, dst.); `CarouselPrevious`/`CarouselNext` = `Button` Sekar ukuran ikon, aria-label dari prop `labels` (default English), disabled sesuai `canPrev/canNext` kecuali `loop`; `CarouselDots` = tombol indikator per item (butuh `count` via context item registration / `itemsCount` prop). Listener `scroll` (passive) + `ResizeObserver` (guard `typeof ResizeObserver !== "undefined"`) di-cleanup.
5. **CodeBlock** — pastikan `CodeBlock` sudah ter-export dan build; tidak ada perubahan API kecuali perbaikan kecil bila ditemukan saat dipakai demo (mis. dukungan `forceMount` tidak relevan). Tambahkan dokumentasi di `docs/components.md`.
6. **Ekspor & build library** — update `packages/react/src/index.ts`; jalankan `bun run typecheck`, `bun run test`, `bun run build` di root `../sekar-ui`; verifikasi `dist/index.d.ts` & `dist/index.js` memuat `Alert`, `Accordion`, `Collapsible`, `Carousel`, `CodeBlock`.
7. **Registry preview** — tambah 5 entri di `COMPONENT_DOCS` beserta demo kecil yang memakai komponen Sekar (Button, Card, dll) dan state React; `usages.ts` snippet import+pakai.
8. **Validasi preview** — `bun run typecheck`, `bun test`, `bun run build`; cek `/preview/components` dan `/docs/components` memuat komponen baru.
9. **Dokumentasi library** — update `docs/components.md` & `CHANGELOG.md` (Unreleased).

## 4. Analisis Risiko & Edge Case

1. **Kontrolled vs uncontrolled** — semua komponen stateful (Accordion, Collapsible, Carousel minimal internal) harus benar saat `value`/`open` diisi dan tidak diisi; jangan update state internal bila terkontrol. Test manual/typecheck memastikan callback menerima tipe benar (single vs multiple).
2. **Aksesibilitas** — trigger wajib `type="button"`, `aria-expanded`, `aria-controls`; content `role="region"` + `aria-labelledby`; Carousel `aria-roledescription="carousel"`, tombol punya `aria-label` dwibahasa via `labels`; pastikan urutan fokus & tidak menelan keyboard di luar komponen.
3. **ID unik & SSR** — gunakan `React.useId()` untuk pasangan trigger/content; jangan akses `window`/`document` saat render (hanya effect) agar aman SSR/Next.js.
4. **Animasi collapse** — pakai grid-template-rows `0fr/1fr` agar tinggi fleksibel; saat tertutup pastikan konten tidak bisa difokus (`hidden`/`inert` atau unmount) dan tidak ada layout shift. Hormati `prefers-reduced-motion` bila menambah transition.
5. **Keyboard Accordion** — ArrowUp/Down/Home/End hanya di antara trigger pada satu root accordion; skip item disabled; fokus tidak bocor ke elemen lain.
6. **Carousel scroll listener & resize** — `scroll` event cepat memicu re-render; batasi dengan state boolean `canPrev/canNext` (hanya update saat berubah) atau rAF. Guard `ResizeObserver` tidak tersedia (happy-dom/SSR). Bersihkan listener & observer saat unmount.
7. **Loop/disabled tombol Carousel** — pembulatan `scrollLeft` desimal (zoom/DPR) bisa bikin `canNext` salah di ujung; gunakan toleransi ±1px.
8. **Nama tipe bentrok** — `AlertTone` sudah dipakai `InformationAlert`; komponen `Alert` memakai `AlertVariant` agar tidak collision di entry `@sofronzz/sekar-ui`.
9. **Ukuran bundle** — komponen tanpa dependency baru; pastikan tsup `treeshake` tetap jalan dan tidak ada import lintas file yang menarik seluruh package.
10. **Regresi** — jangan mengubah `InformationAlert`/`FeedbackBanner`/`Tabs` yang sudah ada; `CodeBlock` sudah dipakai preview dengan varian default, jadi perubahan API hanya boleh aditif.
11. **Registry preview sinkron** — id di `COMPONENT_DOCS` harus unik & punya entri `COMPONENT_USAGE` yang cocok; urutan/​grup mengikuti pola existing agar `group.*` i18n tetap valid (tidak menambah group baru tanpa key).
12. **Test library** — belum ada test komponen di library (hanya color/provider); jangan menambah testing-library dependency yang tidak ada; validasi utama lewat `typecheck` + `build` + demo interaktif di preview.
