import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle,
  Sparkles,
  TrendingUp,
  Wallet,
} from "@sofronzz/sekar-ui";
import {
  Badge,
  MetricCard,
  Sparkline,
  buttonVariants,
  cn,
  type ChartPoint,
} from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { HERO, SITE, UI } from "../content";
import { InstallCommand } from "../components/InstallCommand";

const SPARK: ChartPoint[] = [8, 12, 10, 16, 14, 20, 18, 24].map((value, i) => ({
  label: String(i),
  value,
}));

/** Deretan bar dekoratif untuk visual dashboard di hero. */
const BARS = [42, 68, 54, 82, 63, 91, 74];

/**
 * Hero landing page: headline, deskripsi, perintah install, CTA utama,
 * dan visual dashboard live yang tersusun dari komponen Sekar UI.
 */
export function Hero() {
  const { pick } = useLanguage();

  return (
    <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
      <div className="k-panel flex flex-col justify-center gap-5 p-6 md:p-8">
        <div>
          <Badge variant="accent" size="sm" className="gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            {pick(HERO.eyebrow)}
          </Badge>
        </div>

        <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-content sm:text-4xl md:text-5xl">
          {pick(HERO.titleLead)}{" "}
          <span className="text-accent-strong">{pick(HERO.titleHighlight)}</span>{" "}
          {pick(HERO.titleTail)}
        </h1>

        <p className="max-w-xl text-sm leading-relaxed text-content-muted md:text-base">
          {pick(HERO.description)}
        </p>

        <div className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            {pick(UI.installLabel)}
          </span>
          <InstallCommand command={SITE.installCommand} />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/docs"
            className={cn(buttonVariants({ variant: "primary", size: "md" }), "gap-1.5")}
          >
            {pick(HERO.ctaDocs)}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link to="/preview" className={buttonVariants({ variant: "secondary", size: "md" })}>
            {pick(HERO.ctaPreview)}
          </Link>
        </div>
      </div>

      {/* Visual dashboard live */}
      <div className="k-panel-alt flex flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            Dashboard
          </span>
          <Badge variant="success" size="sm" className="gap-1.5">
            <CheckCircle className="h-3.5 w-3.5" />
            {pick(HERO.heroBadge)}
          </Badge>
        </div>

        <MetricCard
          label={pick(HERO.heroCardLabel)}
          value={HERO.heroCardValue}
          trend={HERO.heroCardTrend}
          trendDirection="up"
          icon={<Wallet className="h-4 w-4" />}
          sparkline={<Sparkline data={SPARK} height={32} />}
        />

        <div className="k-panel flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-xs font-semibold text-content">Revenue</span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent-strong">
              <TrendingUp className="h-3.5 w-3.5" /> +12.5%
            </span>
          </div>
          <div className="flex h-28 items-end gap-2">
            {BARS.map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-md border-2 border-border-strong bg-accent-soft shadow-pop-sm"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="k-panel flex flex-col gap-1 p-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-content-muted">
              Transactions
            </span>
            <span className="k-metric text-lg text-content">24.780</span>
          </div>
          <div className="k-panel flex flex-col gap-1 p-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-content-muted">
              Active users
            </span>
            <span className="k-metric text-lg text-content">12.450</span>
          </div>
        </div>
      </div>
    </section>
  );
}
