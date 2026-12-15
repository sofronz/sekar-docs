import { ArrowUpRight, CheckCircle, Heart, Sparkles } from "@sofronzz/sekar-ui";
import { buttonVariants, cn } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { SITE, UI } from "../content";

/** Section ajakan donasi/support proyek di landing page. */
export function Donate() {
  const { pick } = useLanguage();

  const benefits = [UI.donateBenefit1, UI.donateBenefit2, UI.donateBenefit3];

  return (
    <section
      id="donate"
      className="k-panel-alt grid gap-4 p-5 md:p-7 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center"
    >
      <div className="flex flex-col gap-3">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border-2 border-border-strong bg-surface px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong shadow-pop-sm">
          <Heart className="h-3.5 w-3.5" />
          {pick(UI.donateEyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(UI.donateTitle)}
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-content-muted">
          {pick(UI.donateSubtitle)}
        </p>
        <ul className="flex flex-col gap-1.5">
          {benefits.map((benefit, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-content">
              <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" />
              {pick(benefit)}
            </li>
          ))}
        </ul>
      </div>

      <div className="k-panel flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm">
            <Heart className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-content">Sekar UI</p>
            <p className="text-[11px] text-content-muted">MIT License · v{SITE.version}</p>
          </div>
          <Sparkles className="ml-auto h-4 w-4 text-accent-strong" />
        </div>

        <a
          href={SITE.sponsorUrl}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full gap-2")}
        >
          <Heart className="h-4 w-4" />
          {pick(UI.donateCta)}
          <ArrowUpRight className="h-4 w-4" />
        </a>

        <a
          href={SITE.repoUrl}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "md" }), "w-full")}
        >
          {pick(UI.donateSecondary)}
        </a>

        <p className="text-[11px] leading-relaxed text-content-muted">
          {pick(UI.donateNote)}
        </p>
      </div>
    </section>
  );
}
