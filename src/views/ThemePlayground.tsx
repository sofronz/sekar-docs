import * as React from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Alert,
  Input,
  Label,
  MetricCard,
  Progress,
  SekarProvider,
  Select,
  Sparkline,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  createSekarTheme,
  parseColor,
  type SekarTheme,
} from "@sofronzz/sekar-ui";
import { Plus, Refresh, Sparkles, Wallet } from "@sofronzz/sekar-ui";
import { useLanguage } from "../i18n";
import { CodeBlock } from "@sofronzz/sekar-ui";
import { UI } from "../site/content";

const PRESETS: Array<{ id: string; color: string; label: "grape" | "blue" | "emerald" | "rose" | "amber" | "cyan" }> = [
  { id: "grape", color: "#7c4dff", label: "grape" },
  { id: "blue", color: "#2563eb", label: "blue" },
  { id: "emerald", color: "#10b981", label: "emerald" },
  { id: "rose", color: "#f43f5e", label: "rose" },
  { id: "amber", color: "#f59e0b", label: "amber" },
  { id: "cyan", color: "#06b6d4", label: "cyan" },
];

const FONT_OPTIONS: Array<{ id: "default" | "sans" | "mono"; value?: string }> = [
  { id: "default", value: undefined },
  { id: "sans", value: '"Plus Jakarta Sans Variable", sans-serif' },
  { id: "mono", value: "ui-monospace, SFMono-Regular, Menlo, monospace" },
];

const SPARK_DATA = [8, 12, 10, 16, 14, 20, 18, 24].map((value, index) => ({
  label: String(index),
  value,
}));

/**
 * Theme Playground: ubah warna primary, radius, dan font display lalu lihat
 * komponen Sekar berubah secara live lewat `SekarProvider`.
 *
 * Warna primary menjadi satu-satunya input warna; token turunan (strong, alt,
 * soft, ring, switch, teks kontras) dihitung otomatis oleh library.
 */
export function ThemePlayground() {
  const { t, pick } = useLanguage();
  const [accent, setAccent] = React.useState("#7c4dff");
  const [radius, setRadius] = React.useState(10);
  const [fontId, setFontId] = React.useState<"default" | "sans" | "mono">("default");

  const fontDisplay = FONT_OPTIONS.find((option) => option.id === fontId)?.value;

  const theme = React.useMemo<SekarTheme>(
    () =>
      createSekarTheme({
        accent,
        radius,
        ...(fontDisplay ? { fontDisplay } : {}),
      }),
    [accent, radius, fontDisplay],
  );

  const reset = () => {
    setAccent("#7c4dff");
    setRadius(10);
    setFontId("default");
  };

  const snippet = `import { SekarProvider, createSekarTheme } from "@sofronzz/sekar-ui";

const theme = createSekarTheme({
  accent: "${accent}",
  radius: ${radius},${fontDisplay ? `\n  fontDisplay: '${fontDisplay}',` : ""}
});

<SekarProvider theme={theme}>
  <App />
</SekarProvider>`;

  return (
    <SekarProvider theme={theme}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-content">{t("theme.title")}</h1>
            <p className="text-sm text-content-muted">{t("theme.subtitle")}</p>
          </div>
          <Button variant="outline" onClick={reset}>
            <Refresh className="h-4 w-4" />
            {t("theme.reset")}
          </Button>
        </div>

        <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start">
          {/* Panel kontrol */}
          <div className="k-panel flex flex-col gap-5 p-4 lg:sticky lg:top-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="theme-accent">{t("theme.accent")}</Label>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setAccent(preset.color)}
                    aria-label={t(`theme.preset.${preset.label}` as "theme.preset.grape")}
                    aria-pressed={accent.toLowerCase() === preset.color}
                    title={t(`theme.preset.${preset.label}` as "theme.preset.grape")}
                    className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-border-strong shadow-pop-sm transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-none"
                    style={{ backgroundColor: preset.color }}
                  >
                    {accent.toLowerCase() === preset.color ? (
                      <Sparkles className="h-4 w-4 text-white" />
                    ) : null}
                  </button>
                ))}
              </div>

              <div className="mt-1 flex items-center gap-2">
                <input
                  id="theme-accent"
                  type="color"
                  value={accent}
                  onChange={(event) => setAccent(event.target.value)}
                  aria-label={t("theme.customColor")}
                  className="h-10 w-12 cursor-pointer rounded-md border-2 border-border-strong bg-surface p-1 shadow-pop-sm focus-visible:outline-none"
                />
                <Input
                  value={accent}
                  onChange={(event) => {
                    const value = event.target.value;
                    if (parseColor(value)) setAccent(value.toLowerCase());
                  }}
                  aria-label={t("theme.customColor")}
                  className="font-mono text-xs"
                />
              </div>

              <span className="text-[11px] text-content-muted">{pick({ id: "Preset warna primary", en: "Primary color presets" })}</span>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="theme-radius">{t("theme.radius")}</Label>
                <span className="k-tabular text-xs font-semibold text-content">{radius}px</span>
              </div>
              <input
                id="theme-radius"
                type="range"
                min={0}
                max={20}
                step={1}
                value={radius}
                onChange={(event) => setRadius(Number(event.target.value))}
                className="w-full accent-[var(--k-color-accent)]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="theme-font">{t("theme.fontDisplay")}</Label>
              <Select
                value={fontId}
                onValueChange={(value) => setFontId(value as "default" | "sans" | "mono")}
              >
                <SelectTrigger id="theme-font" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FONT_OPTIONS.map((option) => (
                    <SelectItem key={option.id} value={option.id}>
                      {t(`theme.font.${option.id}` as "theme.font.default")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Alert title={t("theme.note")} variant="info">
              <span className="font-mono text-xs">
                {pick({
                  id: "Cukup satu warna primary, palet aksen lain dihitung otomatis.",
                  en: "One primary color is enough; the rest of the accent palette is derived automatically.",
                })}
              </span>
            </Alert>
          </div>

          {/* Preview */}
          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent-strong" />
              <h2 className="font-display text-base font-bold text-content">{t("theme.preview")}</h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="k-panel flex flex-col gap-3 p-4">
                <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
                  Button
                </span>
                <div className="flex flex-wrap gap-2">
                  <Button>
                    <Plus className="h-4 w-4" />
                    Primary
                  </Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="danger">Danger</Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="accent" size="sm">
                    Accent
                  </Badge>
                  <Badge variant="success" size="sm">
                    Success
                  </Badge>
                  <Badge variant="warning" size="sm">
                    Pending
                  </Badge>
                  <Badge variant="info" size="sm">
                    Info
                  </Badge>
                  <Badge variant="danger" size="sm">
                    Failed
                  </Badge>
                </div>
              </div>

              <div className="k-panel flex flex-col gap-3 p-4">
                <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
                  Form
                </span>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="theme-demo-input">Email</Label>
                  <Input id="theme-demo-input" placeholder="sofronius@sekar.dev" />
                </div>
                <div className="flex items-center gap-3">
                  <Switch defaultChecked aria-label="Notifications" />
                  <span className="text-sm text-content-muted">Notifikasi aktif</span>
                </div>
              </div>

              <MetricCard
                label={pick({ id: "Pendapatan", en: "Revenue" })}
                value="Rp 125.400.000"
                trend="+12.5%"
                trendDirection="up"
                icon={<Wallet className="h-4 w-4" />}
                sparkline={<Sparkline data={SPARK_DATA} height={32} />}
              />

              <div className="k-panel flex flex-col gap-3 p-4">
                <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
                  Progress
                </span>
                <Progress value={72} showValue />
                <Tabs defaultValue="one">
                  <TabsList>
                    <TabsTrigger value="one">Overview</TabsTrigger>
                    <TabsTrigger value="two">Activity</TabsTrigger>
                  </TabsList>
                  <TabsContent value="one">
                    <p className="text-sm text-content-muted">
                      {pick({
                        id: "Komponen mengikuti token tema secara langsung.",
                        en: "Components follow the theme tokens directly.",
                      })}
                    </p>
                  </TabsContent>
                  <TabsContent value="two">
                    <p className="text-sm text-content-muted">
                      {pick({
                        id: "Tab, focus ring, dan switch ikut berubah warna.",
                        en: "Tabs, focus rings, and switches update with the color.",
                      })}
                    </p>
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>{t("theme.codeTitle")}</CardTitle>
                <CardDescription>
                  {pick({
                    id: "Salin konfigurasi tema ini ke aplikasi kamu.",
                    en: "Copy this theme configuration into your app.",
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CodeBlock
                  code={snippet}
                  lang="tsx"
                  labels={{
                    copy: pick(UI.copy),
                    copied: pick(UI.copied),
                    copyAria: pick(UI.copyAria),
                  }}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SekarProvider>
  );
}
