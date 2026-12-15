import {
  Layers,
  Package,
  Star,
  Sparkles,
  CheckCircle,
  Globe,
} from "@sofronzz/sekar-ui";
import * as React from "react";
import { useLanguage } from "../../i18n";
import { FEATURES, UI, type FeatureItem } from "../content";

const ICONS: Record<FeatureItem["icon"], React.ComponentType<{ className?: string }>> = {
  package: Package,
  layers: Layers,
  sparkles: Star,
  palette: Sparkles,
  accessibility: CheckCircle,
  next: Globe,
};

/** Grid fitur utama library dengan ikon dan deskripsi singkat. */
export function Features() {
  const { pick } = useLanguage();

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(UI.featuresEyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(UI.featuresTitle)}
        </h2>
        <p className="max-w-2xl text-sm text-content-muted">{pick(UI.featuresSubtitle)}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => {
          const Icon = ICONS[feature.icon];
          return (
            <article key={feature.id} className="k-panel flex flex-col gap-2 p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-border-strong bg-surface-alt text-accent-strong shadow-pop-sm">
                <Icon className="h-4 w-4" />
              </span>
              <h3 className="font-display text-base font-bold text-content">
                {pick(feature.title)}
              </h3>
              <p className="text-sm leading-relaxed text-content-muted">
                {pick(feature.description)}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
