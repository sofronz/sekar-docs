import { Link } from "react-router-dom";
import { ArrowUpRight, CodeBlock } from "@sofronzz/sekar-ui";
import { buttonVariants, cn } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { QUICK_START_SNIPPET, UI } from "../content";

/** Teaser docs: contoh quick start + CTA ke dokumentasi lengkap. */
export function DocsTeaser() {
  const { pick } = useLanguage();

  return (
    <section className="k-panel-alt grid gap-4 p-4 md:p-6 lg:grid-cols-2 lg:items-center">
      <div className="flex flex-col gap-3">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(UI.docsTeaserEyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(UI.docsTeaserTitle)}
        </h2>
        <p className="text-sm leading-relaxed text-content-muted">
          {pick(UI.docsTeaserSubtitle)}
        </p>
        <div>
          <Link
            to="/docs"
            className={cn(buttonVariants({ variant: "primary", size: "md" }), "gap-1.5")}
          >
            {pick(UI.docsTeaserCta)}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <CodeBlock
        code={QUICK_START_SNIPPET}
        lang="tsx"
        labels={{ copy: pick(UI.copy), copied: pick(UI.copied), copyAria: pick(UI.copyAria) }}
      />
    </section>
  );
}
