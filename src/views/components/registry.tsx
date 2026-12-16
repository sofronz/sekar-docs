import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  AreaChart,
  Badge,
  BarChart,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselItem,
  Checkbox,
  CodeBlock,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Combobox,
  ContentState,
  DataTable,
  DateInput,
  DescriptionItem,
  DescriptionList,
  DonutChart,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  FileUpload,
  Grid,
  GridItem,
  HorizontalBarChart,
  Input,
  Label,
  LineChart,
  MetricCard,
  NavigationItem,
  Pagination,
  Progress,
  RichTextEditor,
  SearchField,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  Sparkline,
  Spinner,
  StackedBarChart,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  TimeInput,
  Timeline,
  TimelineItem,
  ToggleButton,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useToast,
  type DataTableColumn,
  type DataTableFilter,
} from "@sofronzz/sekar-ui";
import { Bell, Layers, Package, Wallet } from "@sofronzz/sekar-ui";
import { localizeDay, useLanguage, type Localized } from "../../i18n";

/** Definisi satu komponen untuk halaman preview. */
export interface ComponentDoc {
  /** Slug unik (dipakai di state halaman). */
  id: string;
  /** Nama tampilan. */
  name: string;
  /** Kelompok (Primitive, Kontrol, Overlay, Data, Feedback). */
  group: string;
  /** Penjelasan singkat (dwibahasa). */
  description: Localized;
  /** Komponen demo yang menampilkan semua varian/state. */
  demo: React.ComponentType;
}

/** Baris contoh tabel. */
type Row = { id: string; user: string; role: string; amount: string; status: string; [key: string]: unknown };

const ROWS: Row[] = [
  { id: "#TRX-001", user: "Ayu Lestari", role: "Admin", amount: "Rp 50.000", status: "Success" },
  { id: "#TRX-002", user: "Budi Santoso", role: "Editor", amount: "Rp 120.000", status: "Pending" },
  { id: "#TRX-003", user: "Citra Dewi", role: "Viewer", amount: "Rp 75.000", status: "Success" },
  { id: "#TRX-004", user: "Dimas Pratama", role: "Editor", amount: "Rp 90.000", status: "Failed" },
  { id: "#TRX-005", user: "Elena Wijaya", role: "Viewer", amount: "Rp 45.000", status: "Success" },
  { id: "#TRX-006", user: "Fajar Nugroho", role: "Admin", amount: "Rp 210.000", status: "Success" },
  { id: "#TRX-007", user: "Gita Permata", role: "Viewer", amount: "Rp 25.000", status: "Pending" },
  { id: "#TRX-008", user: "Hendra Kusuma", role: "Editor", amount: "Rp 60.000", status: "Success" },
  { id: "#TRX-009", user: "Indah Puspita", role: "Viewer", amount: "Rp 15.000", status: "Failed" },
  { id: "#TRX-010", user: "Joko Widodo", role: "Admin", amount: "Rp 175.000", status: "Success" },
  { id: "#TRX-011", user: "Kartika Sari", role: "Editor", amount: "Rp 88.000", status: "Pending" },
  { id: "#TRX-012", user: "Lukman Hakim", role: "Viewer", amount: "Rp 42.000", status: "Success" },
];

const COLUMNS: DataTableColumn<Row>[] = [
  { key: "id", header: "ID", sortable: false },
  { key: "user", header: "User" },
  {
    key: "role",
    header: "Role",
    render: (row) => (
      <Badge variant={row.role === "Admin" ? "accent" : row.role === "Editor" ? "warning" : "neutral"}>
        {row.role}
      </Badge>
    ),
  },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    // accessor numerik agar sorting nominal benar (bukan urut string).
    accessor: (row) => Number(row.amount.replace(/\D/g, "")),
    render: (row) => row.amount,
  },
  {
    key: "status",
    header: "Status",
    sortable: false,
    render: (row) => (
      <Badge
        variant={
          row.status === "Success" ? "success" : row.status === "Pending" ? "pending" : "danger"
        }
      >
        {row.status}
      </Badge>
    ),
  },
];

const FILTERS: DataTableFilter<Row>[] = [
  // Opsi manual.
  { key: "status", label: "Status", options: ["Success", "Pending", "Failed"] },
  // Opsi otomatis dari nilai unik kolom di data.
  { key: "role", label: "Role" },
  // Predikat kustom (filter rentang nominal).
  {
    key: "amount",
    label: "Amount",
    options: ["< Rp 100.000", "≥ Rp 100.000"],
    match: (row, value) => {
      const nominal = Number(row.amount.replace(/\D/g, ""));
      return value.startsWith("<") ? nominal < 100000 : nominal >= 100000;
    },
  },
];


const SPARK = [8, 12, 10, 16, 14, 20, 18, 24].map((value, i) => ({ label: String(i), value }));
const REVENUE = [
  { label: "Sen", value: 32 },
  { label: "Sel", value: 45 },
  { label: "Rab", value: 38 },
  { label: "Kam", value: 61 },
  { label: "Jum", value: 54 },
  { label: "Sab", value: 72 },
  { label: "Min", value: 66 },
];
const TRAFFIC = [
  { label: "Web", value: 58 },
  { label: "iOS", value: 74 },
  { label: "Android", value: 63 },
  { label: "API", value: 40 },
  { label: "Bot", value: 22 },
];
const TARGET = REVENUE.map((d) => ({ label: d.label, value: Math.round(d.value * 78 / 100) }));
const STACK = [
  {
    label: "Sen",
    segments: [
      { name: "Web", value: 30 },
      { name: "iOS", value: 20 },
      { name: "Android", value: 15 },
    ],
  },
  {
    label: "Sel",
    segments: [
      { name: "Web", value: 36 },
      { name: "iOS", value: 24 },
      { name: "Android", value: 18 },
    ],
  },
  {
    label: "Rab",
    segments: [
      { name: "Web", value: 28 },
      { name: "iOS", value: 30 },
      { name: "Android", value: 22 },
    ],
  },
  {
    label: "Kam",
    segments: [
      { name: "Web", value: 40 },
      { name: "iOS", value: 26 },
      { name: "Android", value: 18 },
    ],
  },
];
const DONUT = [
  { label: "Web", value: 58 },
  { label: "iOS", value: 74 },
  { label: "Android", value: 63 },
  { label: "API", value: 40 },
];

/** Demo RichTextEditor: edit HTML lalu lihat hasil render `.k-prose`. */
function RichTextEditorDemo() {
  const [html, setHtml] = React.useState(
    "<h2>Judul artikel</h2><p>Halo <strong>Sekar</strong>! Tulis konten di sini lalu lihat <em>preview</em> di bawah.</p><ul><li>Editor tanpa dependency</li><li>Gaya konten <code>.k-prose</code></li></ul>",
  );
  return (
    <div className="flex flex-col gap-3">
      <RichTextEditor
        value={html}
        onChange={setHtml}
        placeholder="Tulis konten…"
        minHeight={200}
        aria-label="Demo rich text editor"
      />
      <div className="k-panel-inset rounded-md p-3">
        <p className="mb-2 font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          Preview .k-prose
        </p>
        <div className="k-prose" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  );
}

/** Demo FileUpload dengan file awal, batas ukuran, dan daftar hapus. */
function FileUploadDemo() {
  const initial = React.useMemo(
    () => [
      new File(["contoh"], "brand-guideline.pdf", { type: "application/pdf" }),
      new File(["contoh gambar"], "dashboard-hero.png", { type: "image/png" }),
    ],
    [],
  );
  return (
    <FileUpload
      defaultValue={initial}
      accept="image/*,.pdf"
      multiple
      maxSizeMb={10}
      maxFiles={5}
      label="Tarik & lepas file di sini"
      hint="Gambar atau PDF, maks. 10 MB per file"
      buttonLabel="Pilih file"
      messages={{
        remove: "Hapus file",
        tooLarge: "{name} melebihi {max} MB",
        invalidType: "{name} bukan tipe file yang diterima",
        maxFiles: "Maksimal {maxFiles} file",
      }}
    />
  );
}

/* ============================ Demo per komponen ============================ */

function ButtonDemo() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button disabled>Disabled</Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label={t("app.notifications")}>
          <Bell className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function BadgeDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
        <Badge variant="info">Info</Badge>
        <Badge variant="pending">Pending</Badge>
        <Badge variant="accent">Accent</Badge>
        <Badge variant="neutral">Neutral</Badge>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="success" size="sm">Success sm</Badge>
        <Badge variant="accent" size="sm">Accent sm</Badge>
        <Badge variant="neutral" size="sm">Neutral sm</Badge>
      </div>
    </div>
  );
}

function InputDemo() {
  const { t } = useLanguage();
  const [city, setCity] = React.useState("jakarta");
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          Text
        </p>
        <div className="flex max-w-sm flex-col gap-1.5">
          <Label htmlFor="demo-input">{t("demo.fullName")}</Label>
          <Input id="demo-input" placeholder={t("demo.fullNamePlaceholder")} />
        </div>
        <Input placeholder={t("demo.disabled")} disabled className="max-w-sm" />
        <Input defaultValue={t("demo.filledValue")} className="max-w-sm" />
      </div>

      <div className="flex flex-col gap-3">
        <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          Search Field
        </p>
        <SearchField placeholder={t("demo.searchGames")} shortcut="⌘K" containerClassName="max-w-sm" />
        <SearchField placeholder={t("demo.withoutShortcut")} containerClassName="max-w-sm" />
      </div>

      <div className="flex flex-col gap-3">
        <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          Textarea
        </p>
        <div className="flex max-w-sm flex-col gap-1.5">
          <Label htmlFor="demo-textarea">{t("demo.notes")}</Label>
          <Textarea id="demo-textarea" placeholder={t("demo.notesPlaceholder")} />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          Date &amp; Time
        </p>
        <div className="flex flex-wrap gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="demo-date">{t("demo.date")}</Label>
            <DateInput id="demo-date" className="w-48" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="demo-time">{t("demo.time")}</Label>
            <TimeInput id="demo-time" className="w-40" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          Select
        </p>
        <SelectDemo />
      </div>

      <div className="flex flex-col gap-3">
        <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          Select (searchable)
        </p>
        <div className="flex max-w-sm flex-col gap-1.5">
          <Label htmlFor="demo-combobox">{t("demo.city")}</Label>
          <Combobox
            id="demo-combobox"
            value={city}
            onChange={setCity}
            placeholder={t("demo.searchCity")}
            emptyMessage={t("demo.noResults")}
            options={[
              { value: "jakarta", label: "Jakarta" },
              { value: "bandung", label: "Bandung" },
              { value: "surabaya", label: "Surabaya" },
              { value: "yogyakarta", label: "Yogyakarta" },
              { value: "medan", label: "Medan" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

/** Demo grid: kontrol interaktif untuk jumlah kolom dan gap. */
function GridDemo() {
  const { t } = useLanguage();
  const [cols, setCols] = React.useState("3");
  const [gap, setGap] = React.useState("md");
  const colsNum = Number(cols) as 1 | 2 | 3 | 4 | 6 | 12;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1.5">
          <Label>{t("demo.columns")}</Label>
          <Select value={cols} onValueChange={setCols}>
            <SelectTrigger className="w-36" aria-label={t("demo.columns")}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["1", "2", "3", "4", "6", "12"].map((value) => (
                <SelectItem key={value} value={value}>
                  {t("demo.columnsCount", { count: value })}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label>{t("demo.gap")}</Label>
          <Select value={gap} onValueChange={setGap}>
            <SelectTrigger className="w-36" aria-label={t("demo.gap")}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["none", "xs", "sm", "md", "lg", "xl"].map((value) => (
                <SelectItem key={value} value={value}>
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Grid cols={colsNum} gap={gap as "none" | "xs" | "sm" | "md" | "lg" | "xl"}>
        {Array.from({ length: colsNum }, (_, i) => (
          <GridItem key={i}>
            <div className="k-panel p-4 text-center font-display text-sm font-semibold text-content">
              {i + 1}
            </div>
          </GridItem>
        ))}
      </Grid>

      <div className="flex flex-col gap-2">
        <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          {t("demo.responsiveSpan")}
        </p>
        <Grid cols={12} gap="sm">
          <GridItem span={12} md={6}>
            <div className="k-panel p-4 text-center font-display text-sm font-semibold text-content">
              span 12 · md 6
            </div>
          </GridItem>
          <GridItem span={12} md={6}>
            <div className="k-panel p-4 text-center font-display text-sm font-semibold text-content">
              span 12 · md 6
            </div>
          </GridItem>
          <GridItem span={12} md={4}>
            <div className="k-panel p-4 text-center font-display text-sm font-semibold text-content">
              span 12 · md 4
            </div>
          </GridItem>
          <GridItem span={12} md={8}>
            <div className="k-panel p-4 text-center font-display text-sm font-semibold text-content">
              span 12 · md 8
            </div>
          </GridItem>
        </Grid>
      </div>
    </div>
  );
}

function CheckboxDemo() {
  const { t } = useLanguage();
  const [checked, setChecked] = React.useState(true);
  return (
    <div className="flex flex-wrap items-center gap-5">
      <label className="flex items-center gap-2 text-sm text-content">
        <Checkbox checked={checked} onCheckedChange={setChecked} aria-label={t("demo.agree")} />
        {t("demo.agree")}
      </label>
      <label className="flex items-center gap-2 text-sm text-content">
        <Checkbox defaultChecked aria-label={t("demo.defaultChecked")} />
        {t("demo.defaultChecked")}
      </label>
      <label className="flex items-center gap-2 text-sm text-content">
        <Checkbox indeterminate aria-label={t("demo.indeterminate")} />
        {t("demo.indeterminate")}
      </label>
      <label className="flex items-center gap-2 text-sm text-content-muted">
        <Checkbox disabled aria-label={t("demo.disabled")} />
        {t("demo.disabled")}
      </label>
    </div>
  );
}

function TextareaDemo() {
  const { t } = useLanguage();
  return (
    <div className="flex max-w-sm flex-col gap-1.5">
      <Label htmlFor="demo-textarea-standalone">{t("demo.notes")}</Label>
      <Textarea id="demo-textarea-standalone" placeholder={t("demo.notesPlaceholder")} />
    </div>
  );
}

function SearchFieldDemo() {
  const { t } = useLanguage();
  const [query, setQuery] = React.useState("");
  return (
    <div className="flex flex-col gap-3">
      <SearchField
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={t("demo.searchGames")}
        shortcut="⌘K"
        containerClassName="max-w-sm"
      />
      <p className="text-sm text-content-muted">
        {query ? t("demo.searching", { query }) : t("demo.typeToSearch")}
      </p>
    </div>
  );
}

function DateInputDemo() {
  const { t } = useLanguage();
  const [date, setDate] = React.useState("");
  return (
    <div className="flex max-w-xs flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="demo-date-standalone">{t("demo.date")}</Label>
        <DateInput id="demo-date-standalone" value={date} onChange={setDate} />
      </div>
      <p className="text-sm text-content-muted">
        {t("demo.isoValue")}: <span className="font-semibold text-content">{date || "—"}</span>
      </p>
    </div>
  );
}

function TimeInputDemo() {
  const { t } = useLanguage();
  const [time, setTime] = React.useState("");
  return (
    <div className="flex max-w-xs flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="demo-time-standalone">{t("demo.time")}</Label>
        <TimeInput id="demo-time-standalone" value={time} onChange={setTime} />
      </div>
      <p className="text-sm text-content-muted">
        {t("demo.value")}: <span className="font-semibold text-content">{time || "—"}</span>
      </p>
    </div>
  );
}

function ComboboxDemo() {
  const { t } = useLanguage();
  const [city, setCity] = React.useState("");
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="demo-combobox-standalone">{t("demo.city")}</Label>
        <Combobox
          id="demo-combobox-standalone"
          value={city}
          onChange={setCity}
          placeholder={t("demo.searchCity")}
          emptyMessage={t("demo.noResults")}
          options={[
            { value: "jakarta", label: "Jakarta" },
            { value: "bandung", label: "Bandung" },
            { value: "surabaya", label: "Surabaya" },
            { value: "yogyakarta", label: "Yogyakarta" },
            { value: "medan", label: "Medan" },
          ]}
        />
      </div>
      <p className="text-sm text-content-muted">
        {t("demo.selected")}: <span className="font-semibold text-content">{city || "—"}</span>
      </p>
    </div>
  );
}

function LabelDemo() {
  const { t } = useLanguage();
  return (
    <div className="flex max-w-sm flex-col gap-1.5">
      <Label htmlFor="demo-label">{t("demo.formLabel")}</Label>
      <Input id="demo-label" placeholder={t("demo.connectedLabel")} />
    </div>
  );
}

function SeparatorDemo() {
  const { t } = useLanguage();
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <p className="text-sm text-content">{t("demo.topSection")}</p>
      <Separator />
      <p className="text-sm text-content">{t("demo.bottomSection")}</p>
      <div className="flex h-10 items-center gap-3">
        <span className="text-sm">{t("demo.left")}</span>
        <Separator orientation="vertical" />
        <span className="text-sm">{t("demo.right")}</span>
      </div>
    </div>
  );
}

function SkeletonDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-3 w-1/2" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
      <Skeleton className="h-24 w-full" />
    </div>
  );
}

function SpinnerDemo() {
  const { pick } = useLanguage();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-6">
        <Spinner size={16} />
        <Spinner size={24} />
        <Spinner size={32} />
        <Spinner size={40} label={pick({ id: "Memuat data", en: "Loading data" })} />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button disabled>
          <Spinner size={16} tone="current" />
          {pick({ id: "Memuat…", en: "Loading…" })}
        </Button>
      </div>
    </div>
  );
}

function SelectDemo() {
  const { t } = useLanguage();
  const [value, setValue] = React.useState("id");
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <Select value={value} onValueChange={setValue}>
        <SelectTrigger aria-label={t("settings.language")}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="id">Bahasa Indonesia</SelectItem>
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="ja">日本語</SelectItem>
        </SelectContent>
      </Select>
      <p className="text-sm text-content-muted">{t("demo.selected")}: {value}</p>
    </div>
  );
}

function SwitchDemo() {
  const { t } = useLanguage();
  const [on, setOn] = React.useState(true);
  return (
    <div className="flex items-center gap-4">
      <Switch checked={on} onCheckedChange={setOn} aria-label={t("app.notifications")} />
      <span className="text-sm text-content-muted">
        {on ? t("common.on") : t("common.off")}
      </span>
      <Switch aria-label={t("common.inactive")} />
      <Switch disabled defaultChecked aria-label={t("demo.disabled")} />
    </div>
  );
}

function ToggleButtonDemo() {
  const { t } = useLanguage();
  const [pressed, setPressed] = React.useState(true);
  return (
    <div className="flex items-center gap-3">
      <ToggleButton pressed={pressed} onPressedChange={setPressed}>
        {pressed ? t("common.active") : t("common.off")}
      </ToggleButton>
      <ToggleButton>{t("demo.default")}</ToggleButton>
    </div>
  );
}

function ProgressDemo() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <Progress value={30} showValue />
      <Progress value={70} showValue />
      <Progress value={100} showValue />
    </div>
  );
}

function PaginationDemo() {
  const { t } = useLanguage();
  const [page, setPage] = React.useState(4);
  return (
    <div className="flex flex-col gap-3">
      <Pagination page={page} totalPages={25} onPageChange={setPage} />
      <p className="text-sm text-content-muted">{t("demo.activePage")}: {page}</p>
    </div>
  );
}

function NavigationItemDemo() {
  const { t } = useLanguage();
  return (
    <div className="flex max-w-xs flex-col gap-2">
      <NavigationItem label={t("demo.navDashboard")} active icon={<Layers className="h-4 w-4" />} />
      <NavigationItem label={t("demo.navTransactions")} icon={<Wallet className="h-4 w-4" />} />
      <NavigationItem label={t("demo.navProducts")} icon={<Package className="h-4 w-4" />} />
    </div>
  );
}

function DialogDemo() {
  const { t } = useLanguage();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>{t("demo.openDialog")}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("demo.orderConfirm")}</DialogTitle>
          <DialogDescription>{t("demo.orderConfirmDesc")}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">{t("demo.cancel")}</Button>
          </DialogClose>
          <Button>{t("demo.continue")}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function SheetDemo() {
  const { t } = useLanguage();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary">{t("demo.openDrawer")}</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>{t("demo.txDetail")}</SheetTitle>
          <SheetDescription>#TRX-001 · Rp 50.000</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-2 text-sm text-content-muted">
          <p>{t("demo.user")}: Ayu Lestari</p>
          <p>{t("demo.status")}: Success</p>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">{t("demo.close")}</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function ToastDemo() {
  const { t } = useLanguage();
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        onClick={() =>
          toast({ title: t("demo.saved"), description: t("demo.changesSaved") })
        }
      >
        {t("demo.defaultToast")}
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast({ title: t("demo.success"), variant: "success" })}
      >
        {t("demo.successToast")}
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast({ title: t("demo.failed"), description: t("demo.tryAgain"), variant: "danger" })
        }
      >
        {t("demo.dangerToast")}
      </Button>
    </div>
  );
}

function TooltipDemo() {
  const { t } = useLanguage();
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">{t("demo.hoverMe")}</Button>
      </TooltipTrigger>
      <TooltipContent>{t("demo.thisTooltip")}</TooltipContent>
    </Tooltip>
  );
}

function DropdownMenuDemo() {
  const { t } = useLanguage();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">{t("demo.openMenu")}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>{t("demo.actions")}</DropdownMenuLabel>
        <DropdownMenuItem>
          {t("demo.edit")} <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          {t("demo.duplicate")} <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>{t("demo.delete")}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function CardDemo() {
  const { t } = useLanguage();
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>{t("demo.cardTitle")}</CardTitle>
        <CardDescription>{t("demo.cardDesc")}</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-content-muted">{t("demo.cardContent")}</CardContent>
      <CardFooter>
        <Button size="sm">{t("demo.action")}</Button>
        <Button size="sm" variant="outline">
          {t("demo.cancel")}
        </Button>
      </CardFooter>
    </Card>
  );
}

function MetricCardDemo() {
  const { t } = useLanguage();
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <MetricCard
        label={t("overview.totalRevenue")}
        value="Rp 125.400.000"
        trend="12.5%"
        icon={<Wallet className="h-4 w-4" />}
        sparkline={<AreaChart data={SPARK} height={32} showDots={false} />}
      />
      <MetricCard
        label={t("overview.conversionRate")}
        value="3.48%"
        trend="0.2%"
        trendDirection="down"
        icon={<Bell className="h-4 w-4" />}
        sparkline={
          <AreaChart data={SPARK} height={32} showDots={false} color="var(--k-color-danger)" />
        }
      />
    </div>
  );
}

function DataTableDemo() {
  const { t } = useLanguage();
  const [rows, setRows] = React.useState<Row[]>(ROWS);
  const [selected, setSelected] = React.useState<Row[]>([]);
  const [active, setActive] = React.useState<Row | null>(null);
  const [loading, setLoading] = React.useState(false);
  const { toast } = useToast();

  const handleDelete = () => {
    const ids = new Set(selected.map((row) => row.id));
    setRows((prev) => prev.filter((row) => !ids.has(row.id)));
    setSelected([]);
    setActive(null);
    toast({ title: t("demo.rowsDeleted", { count: ids.size }), variant: "success" });
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-content-muted">
        {loading
          ? t("demo.loadingData")
          : `${t("demo.rowsSelected", { count: selected.length })}${
              active ? ` · ${t("demo.lastClick", { id: active.id })}` : ""
            }`}
      </p>

      <DataTable
        columns={COLUMNS}
        data={rows}
        rowKey={(row) => row.id}
        searchable
        searchPlaceholder="Cari ID / user / role…"
        filters={FILTERS}
        labels={{
          all: (label) => t("datatable.all", { label }),
          filterAria: (label) => t("datatable.filterAria", { label }),
          resetFilters: t("datatable.reset"),
          searchAria: t("datatable.searchAria"),
          selectAll: t("datatable.selectAll"),
          selectRow: t("datatable.selectRow"),
          showing: (from, to, total) => t("datatable.showing", { from, to, total }),
          zeroData: t("datatable.empty"),
          rows: t("datatable.rows"),
          pageSizeAria: t("datatable.pageSizeAria"),
        }}
        toolbarActions={
          <>
            <Button variant="outline" size="sm" onClick={() => setLoading((value) => !value)}>
              {loading ? t("demo.showData") : t("demo.simulateLoading")}
            </Button>
            {selected.length > 0 ? (
              <Button variant="danger" size="sm" onClick={handleDelete}>
                {t("demo.deleteRows", { count: selected.length })}
              </Button>
            ) : null}
          </>
        }
        selectable
        onSelectionChange={setSelected}
        onRowClick={setActive}
        defaultSort={{ key: "user", dir: "asc" }}
        pageSize={5}
        pageSizeOptions={[5, 10, 20]}
        stickyHeader
        maxHeight={360}
        loading={loading}
      />

      <div className="k-panel-alt rounded-md px-4 py-3 text-sm text-content-muted">
        {active ? (
          <>
            {t("demo.rowDetail")}{" "}
            <span className="font-semibold text-content">{active.id}</span> · {active.user} ·{
              " "
            }
            {active.amount} · {active.status}
          </>
        ) : (
          t("demo.rowDetailHint")
        )}
      </div>
    </div>
  );
}

function ChartSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
        {title}
      </p>
      {children}
    </div>
  );
}

function ChartDemo() {
  const { lang, t } = useLanguage();
  const localize = (points: typeof REVENUE) =>
    points.map((point) => ({ ...point, label: localizeDay(point.label, lang) }));
  const revenueData = localize(REVENUE);
  const targetData = localize(TARGET);
  const stackData = STACK.map((datum) => ({
    ...datum,
    label: localizeDay(datum.label, lang),
  }));

  return (
    <div className="flex flex-col gap-7">
      <ChartSection title="AreaChart">
        <AreaChart data={revenueData} height={180} />
      </ChartSection>

      <ChartSection title={`LineChart · ${t("demo.chartMultiSeries")}`}>
        <LineChart
          series={[
            { name: "Revenue", data: revenueData },
            { name: "Target", data: targetData, color: "var(--k-color-gold)" },
          ]}
          height={200}
        />
      </ChartSection>

      <ChartSection title={`BarChart · ${t("demo.chartValuesOnTop")}`}>
        <BarChart data={TRAFFIC} height={180} showValues />
      </ChartSection>

      <ChartSection title="HorizontalBarChart">
        <HorizontalBarChart data={TRAFFIC} />
      </ChartSection>

      <ChartSection title="StackedBarChart">
        <StackedBarChart data={stackData} height={180} />
      </ChartSection>

      <ChartSection title="DonutChart">
        <DonutChart data={DONUT} centerLabel="Sesi" />
      </ChartSection>

      <ChartSection title="Sparkline">
        <div className="w-44">
          <Sparkline data={SPARK} height={40} />
        </div>
      </ChartSection>
    </div>
  );
}

function ContentStateDemo() {
  const { t } = useLanguage();
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <ContentState state="loading" title={t("demo.loading")} />
      <ContentState
        state="empty"
        title={t("demo.noData")}
        description={t("demo.addNewItem")}
      />
      <ContentState
        state="error"
        title={t("demo.loadFailed")}
        description={t("demo.tryAgainDesc")}
      />
    </div>
  );
}

function TabsDemo() {
  const { t } = useLanguage();
  return (
    <div className="max-w-xl">
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">{t("demo.tabsOverview")}</TabsTrigger>
          <TabsTrigger value="activity">{t("demo.tabsActivity")}</TabsTrigger>
          <TabsTrigger value="settings">{t("demo.tabsSettings")}</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <div className="k-panel-inset rounded-md p-4 text-sm text-content-muted">
            {t("demo.tabsOverviewBody")}
          </div>
        </TabsContent>
        <TabsContent value="activity">
          <div className="k-panel-inset rounded-md p-4 text-sm text-content-muted">
            {t("demo.tabsActivityBody")}
          </div>
        </TabsContent>
        <TabsContent value="settings">
          <div className="k-panel-inset rounded-md p-4 text-sm text-content-muted">
            {t("demo.tabsSettingsBody")}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function DescriptionListDemo() {
  const { t } = useLanguage();
  return (
    <DescriptionList className="max-w-md">
      <DescriptionItem label={t("demo.dlOrder")}>#TRX-78492</DescriptionItem>
      <DescriptionItem label={t("demo.dlCustomer")}>Ayu Lestari</DescriptionItem>
      <DescriptionItem label={t("demo.dlMethod")}>QRIS</DescriptionItem>
      <DescriptionItem label={t("demo.dlAmount")}>Rp 50.000</DescriptionItem>
      <DescriptionItem label={t("demo.dlStatus")}>
        <Badge variant="success" size="sm">
          {t("common.statusSuccess")}
        </Badge>
      </DescriptionItem>
    </DescriptionList>
  );
}

function TimelineDemo() {
  const { t } = useLanguage();
  return (
    <div className="max-w-md">
      <Timeline>
        <TimelineItem
          title={t("demo.timelineCreated")}
          description={t("demo.timelineCreatedDesc")}
          time="14:20"
        />
        <TimelineItem
          title={t("demo.timelinePaid")}
          description={t("demo.timelinePaidDesc")}
          time="14:21"
          tone="success"
        />
        <TimelineItem
          title={t("demo.timelineShipped")}
          description={t("demo.timelineShippedDesc")}
          time="14:25"
          tone="warning"
        />
        <TimelineItem
          title={t("demo.timelineDelivered")}
          description={t("demo.timelineDeliveredDesc")}
          time="14:30"
          tone="success"
        />
      </Timeline>
    </div>
  );
}


function AlertDemo() {
  const { pick } = useLanguage();
  const [dismissed, setDismissed] = React.useState(false);
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <Alert
        variant="info"
        title={pick({ id: "Pembaruan tersedia", en: "Update available" })}
        description={pick({
          id: "Versi 1.2.0 sudah siap dipasang di proyek kamu.",
          en: "Version 1.2.0 is ready to install in your project.",
        })}
      />
      <Alert
        variant="success"
        title={pick({ id: "Tersimpan", en: "Saved" })}
        description={pick({
          id: "Perubahan artikel berhasil disimpan.",
          en: "Your post changes were saved.",
        })}
        action={
          <Button size="sm" variant="outline">
            {pick({ id: "Lihat", en: "View" })}
          </Button>
        }
      />
      {dismissed ? (
        <Button variant="outline" size="sm" onClick={() => setDismissed(false)}>
          {pick({ id: "Tampilkan lagi", en: "Show again" })}
        </Button>
      ) : (
        <Alert
          variant="warning"
          title={pick({ id: "Kuota hampir habis", en: "Quota almost used up" })}
          description={pick({
            id: "Sisa 2 GB dari 10 GB bulan ini.",
            en: "2 GB left out of 10 GB this month.",
          })}
          onClose={() => setDismissed(true)}
          closeLabel={pick({ id: "Tutup", en: "Close" })}
        />
      )}
      <Alert variant="danger" icon={false}>
        <AlertTitle>{pick({ id: "Pembayaran gagal", en: "Payment failed" })}</AlertTitle>
        <AlertDescription>
          {pick({
            id: "Kartu ditolak oleh bank penerbit. Coba kartu lain.",
            en: "The card was declined by the issuing bank. Try another card.",
          })}
        </AlertDescription>
        <AlertAction>
          <Button size="sm" variant="outline">
            {pick({ id: "Coba lagi", en: "Try again" })}
          </Button>
        </AlertAction>
      </Alert>
    </div>
  );
}

function AccordionDemo() {
  const { pick } = useLanguage();
  return (
    <div className="max-w-xl">
      <Accordion type="single" collapsible defaultValue="shipping">
        <AccordionItem value="shipping">
          <AccordionTrigger>{pick({ id: "Pengiriman", en: "Shipping" })}</AccordionTrigger>
          <AccordionContent>
            {pick({
              id: "Pesanan dikirim dalam 1–2 hari kerja setelah pembayaran dikonfirmasi.",
              en: "Orders ship within 1–2 business days after payment is confirmed.",
            })}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionTrigger>{pick({ id: "Pengembalian", en: "Returns" })}</AccordionTrigger>
          <AccordionContent>
            {pick({
              id: "Barang dapat dikembalikan dalam 14 hari dengan kondisi asli.",
              en: "Items can be returned within 14 days in their original condition.",
            })}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="support" disabled>
          <AccordionTrigger>{pick({ id: "Bantuan (nonaktif)", en: "Support (disabled)" })}</AccordionTrigger>
          <AccordionContent>
            {pick({ id: "Hubungi tim kami.", en: "Contact our team." })}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

function CollapsibleDemo() {
  const { pick } = useLanguage();
  return (
    <div className="max-w-xl">
      <Collapsible className="gap-2" defaultOpen>
        <CollapsibleTrigger>
          {pick({ id: "Detail pengiriman", en: "Shipping details" })}
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="k-panel-alt rounded-md p-3 text-sm text-content-muted">
            {pick({
              id: "Kurir: Sekar Express · Estimasi tiba: 2 hari kerja · No. resi: SKR-889201.",
              en: "Courier: Sekar Express · ETA: 2 business days · Tracking no: SKR-889201.",
            })}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

function CarouselDemo() {
  const { pick } = useLanguage();
  const slides = [1, 2, 3];
  const renderSlide = (slide: number) => (
    <CarouselItem key={slide}>
      <div className="k-panel-alt flex h-28 items-center justify-center font-display text-lg font-bold text-content">
        Slide {slide}
      </div>
    </CarouselItem>
  );
  return (
    <div className="flex max-w-md flex-col gap-6 px-12 py-2">
      <div className="flex flex-col gap-2">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          {pick({ id: "Dengan tombol", en: "With buttons" })}
        </span>
        <Carousel controls="both">
          <CarouselContent>{slides.map(renderSlide)}</CarouselContent>
        </Carousel>
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          {pick({ id: "Tanpa tombol (geser)", en: "No buttons (swipe)" })}
        </span>
        <Carousel controls="dots">
          <CarouselContent>{slides.map(renderSlide)}</CarouselContent>
        </Carousel>
      </div>
    </div>
  );
}

function CodeBlockDemo() {
  const { pick } = useLanguage();
  const code = `import { Button } from "@sofronzz/sekar-ui";

export function SaveButton() {
  return <Button variant="primary">Simpan</Button>;
}`;
  return (
    <div className="max-w-xl">
      <CodeBlock
        code={code}
        lang="tsx"
        labels={{
          copy: pick({ id: "Salin", en: "Copy" }),
          copied: pick({ id: "Tersalin!", en: "Copied!" }),
          copyAria: pick({ id: "Salin ke clipboard", en: "Copy to clipboard" }),
        }}
      />
    </div>
  );
}

/* ============================ Registry ============================ */

/** Daftar seluruh komponen yang punya halaman preview. */
export const COMPONENT_DOCS: ComponentDoc[] = [
  {
    id: "grid",
    name: "Grid",
    group: "Layout",
    description: {
      id: "Grid 12 kolom responsif: atur kolom (cols/sm/md/lg/xl), gap, dan span per item.",
      en: "Responsive 12-column grid: configure columns (cols/sm/md/lg/xl), gap, and per-item span.",
    },
    demo: GridDemo,
  },
  {
    id: "button",
    name: "Button",
    group: "Primitive",
    description: {
      id: "Tombol dengan varian warna, ukuran, dan state.",
      en: "Buttons with color variants, sizes, and states.",
    },
    demo: ButtonDemo,
  },
  {
    id: "badge",
    name: "Badge",
    group: "Primitive",
    description: {
      id: "Label status kecil dengan varian warna.",
      en: "Small status labels with color variants.",
    },
    demo: BadgeDemo,
  },
  {
    id: "input",
    name: "Input",
    group: "Primitive",
    description: {
      id: "Semua tipe input: text, search, textarea, date, time, select, searchable select.",
      en: "All input types: text, search, textarea, date, time, select, searchable select.",
    },
    demo: InputDemo,
  },
  {
    id: "textarea",
    name: "Textarea",
    group: "Primitive",
    description: {
      id: "Area teks multi-baris dengan border panel.",
      en: "Multi-line text area with panel border.",
    },
    demo: TextareaDemo,
  },
  {
    id: "search-field",
    name: "SearchField",
    group: "Primitive",
    description: {
      id: "Kolom pencarian dengan ikon dan shortcut opsional.",
      en: "Search field with an icon and optional shortcut.",
    },
    demo: SearchFieldDemo,
  },
  {
    id: "select",
    name: "Select",
    group: "Kontrol",
    description: {
      id: "Dropdown pilih satu nilai dengan panel kustom.",
      en: "Single-value dropdown with a custom panel.",
    },
    demo: SelectDemo,
  },
  {
    id: "combobox",
    name: "Combobox",
    group: "Kontrol",
    description: {
      id: "Select yang bisa dicari (filter opsi saat mengetik).",
      en: "Searchable select (filters options as you type).",
    },
    demo: ComboboxDemo,
  },
  {
    id: "date-input",
    name: "DateInput",
    group: "Kontrol",
    description: {
      id: "Input tanggal dengan kalender custom (nilai ISO yyyy-mm-dd).",
      en: "Date input with a custom calendar (ISO yyyy-mm-dd value).",
    },
    demo: DateInputDemo,
  },
  {
    id: "time-input",
    name: "TimeInput",
    group: "Kontrol",
    description: {
      id: "Input waktu HH:mm dengan picker jam & menit.",
      en: "HH:mm time input with hour & minute pickers.",
    },
    demo: TimeInputDemo,
  },
  {
    id: "label",
    name: "Label",
    group: "Primitive",
    description: {
      id: "Label form huruf kapital berjarak.",
      en: "Spaced uppercase form label.",
    },
    demo: LabelDemo,
  },
  {
    id: "separator",
    name: "Separator",
    group: "Primitive",
    description: {
      id: "Garis pemisah horizontal/vertikal.",
      en: "Horizontal or vertical divider line.",
    },
    demo: SeparatorDemo,
  },
  {
    id: "skeleton",
    name: "Skeleton",
    group: "Primitive",
    description: {
      id: "Placeholder loading berdenyut.",
      en: "Pulsing loading placeholder.",
    },
    demo: SkeletonDemo,
  },
  {
    id: "spinner",
    name: "Spinner",
    group: "Primitive",
    description: {
      id: "Indikator loading berputar.",
      en: "Spinning loading indicator.",
    },
    demo: SpinnerDemo,
  },
  {
    id: "switch",
    name: "Switch",
    group: "Kontrol",
    description: { id: "Saklar on/off.", en: "On/off switch." },
    demo: SwitchDemo,
  },
  {
    id: "file-upload",
    name: "FileUpload",
    group: "Kontrol",
    description: {
      id: "Input upload file dengan dropzone, daftar file, dan validasi ukuran/tipe.",
      en: "File upload input with dropzone, file list, and size/type validation.",
    },
    demo: FileUploadDemo,
  },
  {
    id: "rich-text-editor",
    name: "RichTextEditor",
    group: "Kontrol",
    description: {
      id: "Editor teks kaya tanpa dependency dengan toolbar format dan sanitasi paste.",
      en: "Dependency-free rich text editor with a formatting toolbar and paste sanitization.",
    },
    demo: RichTextEditorDemo,
  },
  {
    id: "checkbox",
    name: "Checkbox",
    group: "Kontrol",
    description: {
      id: "Kotak centang dengan state checked, indeterminate, dan disabled.",
      en: "Checkbox with checked, indeterminate, and disabled states.",
    },
    demo: CheckboxDemo,
  },
  {
    id: "toggle-button",
    name: "ToggleButton",
    group: "Kontrol",
    description: { id: "Tombol toggle aktif/mati.", en: "Active/inactive toggle button." },
    demo: ToggleButtonDemo,
  },
  {
    id: "progress",
    name: "Progress",
    group: "Kontrol",
    description: { id: "Bar progres dengan persentase.", en: "Progress bar with percentage." },
    demo: ProgressDemo,
  },
  {
    id: "pagination",
    name: "Pagination",
    group: "Kontrol",
    description: { id: "Navigasi halaman berelipsis.", en: "Page navigation with ellipsis." },
    demo: PaginationDemo,
  },
  {
    id: "tabs",
    name: "Tabs",
    group: "Kontrol",
    description: {
      id: "Pisahkan konten ke beberapa tab dengan navigasi keyboard.",
      en: "Split content into tabs with keyboard navigation.",
    },
    demo: TabsDemo,
  },
  {
    id: "navigation-item",
    name: "NavigationItem",
    group: "Kontrol",
    description: { id: "Item navigasi sidebar.", en: "Sidebar navigation item." },
    demo: NavigationItemDemo,
  },
  {
    id: "dialog",
    name: "Dialog",
    group: "Overlay",
    description: { id: "Modal konfirmasi di tengah layar.", en: "Centered confirmation modal." },
    demo: DialogDemo,
  },
  {
    id: "sheet",
    name: "Sheet",
    group: "Overlay",
    description: { id: "Drawer yang muncul dari sisi layar.", en: "Drawer sliding in from screen edge." },
    demo: SheetDemo,
  },
  {
    id: "toast",
    name: "Toast",
    group: "Overlay",
    description: { id: "Notifikasi pojok layar.", en: "On-screen notification toast." },
    demo: ToastDemo,
  },
  {
    id: "tooltip",
    name: "Tooltip",
    group: "Overlay",
    description: { id: "Keterangan saat kursor diarahkan.", en: "Hint shown on hover." },
    demo: TooltipDemo,
  },
  {
    id: "dropdown-menu",
    name: "Dropdown Menu",
    group: "Overlay",
    description: { id: "Menu aksi yang bisa dibuka.", en: "Expandable action menu." },
    demo: DropdownMenuDemo,
  },
  {
    id: "card",
    name: "Card",
    group: "Data",
    description: {
      id: "Kartu panel dengan header, isi, dan footer.",
      en: "Panel card with header, content, and footer.",
    },
    demo: CardDemo,
  },
  {
    id: "metric-card",
    name: "MetricCard",
    group: "Data",
    description: {
      id: "Kartu metrik dengan tren dan sparkline.",
      en: "Metric card with trend and sparkline.",
    },
    demo: MetricCardDemo,
  },
  {
    id: "description-list",
    name: "DescriptionList",
    group: "Data",
    description: {
      id: "Daftar label–nilai untuk metadata detail.",
      en: "Label–value list for detail metadata.",
    },
    demo: DescriptionListDemo,
  },
  {
    id: "timeline",
    name: "Timeline",
    group: "Data",
    description: {
      id: "Riwayat event vertikal dengan tone status.",
      en: "Vertical event history with status tones.",
    },
    demo: TimelineDemo,
  },
  {
    id: "data-table",
    name: "DataTable",
    group: "Data",
    description: {
      id: "Tabel data: sorting, pencarian, filter kolom (manual/otomatis/kustom), seleksi baris, paginasi + pilih jumlah baris, sticky header, klik baris, loading.",
      en: "Data table: sorting, search, column filters (manual/auto/custom), row selection, pagination + page size, sticky header, row click, loading.",
    },
    demo: DataTableDemo,
  },
  {
    id: "chart",
    name: "Chart",
    group: "Data",
    description: {
      id: "Kumpulan chart: Area, Line, Bar, Horizontal Bar, Stacked Bar, Donut, Sparkline.",
      en: "Chart collection: Area, Line, Bar, Horizontal Bar, Stacked Bar, Donut, Sparkline.",
    },
    demo: ChartDemo,
  },
  {
    id: "content-state",
    name: "ContentState",
    group: "Data",
    description: { id: "State loading, kosong, dan error.", en: "Loading, empty, and error states." },
    demo: ContentStateDemo,
  },
  {
    id: "alert",
    name: "Alert",
    group: "Feedback",
    description: {
      id: "Alert serbaguna (properti maupun komposisi) dengan variant info, success, warning, danger, aksi, dan tombol tutup.",
      en: "All-purpose alert (props or composition) with info, success, warning, danger variants, action, and close button.",
    },
    demo: AlertDemo,
  },
  {
    id: "accordion",
    name: "Accordion",
    group: "Layout",
    description: {
      id: "Daftar panel buka-tutup (single/multiple) dengan navigasi keyboard.",
      en: "Expandable panel list (single/multiple) with keyboard navigation.",
    },
    demo: AccordionDemo,
  },
  {
    id: "collapsible",
    name: "Collapsible",
    group: "Layout",
    description: {
      id: "Disclosure sederhana controlled/uncontrolled untuk konten apa pun.",
      en: "Simple controlled/uncontrolled disclosure for any content.",
    },
    demo: CollapsibleDemo,
  },
  {
    id: "carousel",
    name: "Carousel",
    group: "Layout",
    description: {
      id: "Carousel scroll-snap native dengan mode kontrol buttons/dots/both/none.",
      en: "Native scroll-snap carousel with buttons/dots/both/none control modes.",
    },
    demo: CarouselDemo,
  },
  {
    id: "code-block",
    name: "CodeBlock",
    group: "Primitive",
    description: {
      id: "Blok kode dengan label bahasa dan tombol salin built-in.",
      en: "Code block with language label and built-in copy button.",
    },
    demo: CodeBlockDemo,
  },
];

/** Daftar komponen terurut alfabetis berdasarkan nama (untuk daftar navigasi). */
export const COMPONENT_DOCS_SORTED: ComponentDoc[] = [...COMPONENT_DOCS].sort((a, b) =>
  a.name.localeCompare(b.name),
);

/** Cari satu dokumen berdasarkan id. */
export function findComponentDoc(id: string): ComponentDoc | undefined {
  return COMPONENT_DOCS.find((doc) => doc.id === id);
}
