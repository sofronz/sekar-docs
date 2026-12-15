import {
  Badge,
  Button,
  Input,
  Label,
  Progress,
  SearchField,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Timeline,
  TimelineItem,
} from "@sofronzz/sekar-ui";
import { Plus, Sparkles } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { UI } from "../content";

/**
 * Showcase komponen live di landing.
 *
 * Semua yang tampil dirender langsung oleh komponen Sekar UI (bukan gambar)
 * sehingga pengunjung bisa melihat dan mencoba interaksinya.
 */
export function ComponentShowcase() {
  const { pick } = useLanguage();

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(UI.showcaseEyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(UI.showcaseTitle)}
        </h2>
        <p className="max-w-2xl text-sm text-content-muted">{pick(UI.showcaseSubtitle)}</p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {/* Buttons & badges */}
        <div className="k-panel flex flex-col gap-4 p-4">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            Button &amp; Badge
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm">
              <Plus className="h-3.5 w-3.5" />
              {pick({ id: "Tambah", en: "Add" })}
            </Button>
            <Button size="sm" variant="secondary">
              Secondary
            </Button>
            <Button size="sm" variant="outline">
              Outline
            </Button>
            <Button size="sm" variant="ghost">
              Ghost
            </Button>
            <Button size="sm" variant="danger">
              Danger
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success" size="sm">
              Success
            </Badge>
            <Badge variant="warning" size="sm">
              Pending
            </Badge>
            <Badge variant="danger" size="sm">
              Failed
            </Badge>
            <Badge variant="info" size="sm">
              Info
            </Badge>
            <Badge variant="accent" size="sm">
              Accent
            </Badge>
            <Badge variant="neutral" size="sm">
              Neutral
            </Badge>
          </div>
        </div>

        {/* Form controls */}
        <div className="k-panel flex flex-col gap-4 p-4">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            Form
          </span>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="landing-email">Email</Label>
            <Input id="landing-email" placeholder="sofronius@sekar.dev" />
          </div>
          <SearchField placeholder={pick({ id: "Cari apa saja…", en: "Search anything…" })} shortcut="⌘K" />
          <div className="flex items-center gap-3">
            <Switch defaultChecked aria-label="Notifications" />
            <span className="text-sm text-content-muted">
              {pick({ id: "Notifikasi aktif", en: "Notifications on" })}
            </span>
          </div>
        </div>

        {/* Feedback */}
        <div className="k-panel flex flex-col gap-4 p-4">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            Progress &amp; Timeline
          </span>
          <Progress value={68} showValue />
          <Timeline>
            <TimelineItem
              title="Order created"
              description="#TRX-78492"
              tone="success"
              time="09:41"
            />
            <TimelineItem
              title="Payment confirmed"
              description="QRIS"
              tone="default"
              time="09:43"
            />
            <TimelineItem
              title="Fulfilled"
              description="Courier pickup"
              tone="warning"
              time="10:05"
            />
          </Timeline>
        </div>

        {/* Tabs */}
        <div className="k-panel flex flex-col gap-4 p-4">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            Tabs
          </span>
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="flex items-start gap-2 text-sm text-content-muted">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" />
                {pick({
                  id: "Aksesibel lewat keyboard dan ARIA role tab/tabpanel.",
                  en: "Keyboard accessible with ARIA tab/tabpanel roles.",
                })}
              </p>
            </TabsContent>
            <TabsContent value="activity">
              <p className="text-sm text-content-muted">
                {pick({
                  id: "Konten tab activity dirender saat dipilih.",
                  en: "Activity tab content renders when selected.",
                })}
              </p>
            </TabsContent>
            <TabsContent value="settings">
              <p className="text-sm text-content-muted">
                {pick({
                  id: "Tab controlled maupun uncontrolled sama-sama didukung.",
                  en: "Both controlled and uncontrolled tabs are supported.",
                })}
              </p>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
