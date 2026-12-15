import { Link } from "react-router-dom";
import { ArrowUpRight } from "@sofronzz/sekar-ui";
import { Badge, cn, buttonVariants } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { GALLERY, UI } from "../content";
import { SCREENSHOTS } from "../screenshots";

/**
 * Galeri screenshot preview dashboard.
 *
 * Setiap kartu menampilkan screenshot (lazy-loaded) dan menautkan ke versi
 * live route dashboard yang sesuai.
 */
export function PreviewGallery() {
  const { pick } = useLanguage();

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(UI.galleryEyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(UI.galleryTitle)}
        </h2>
        <p className="max-w-2xl text-sm text-content-muted">{pick(UI.gallerySubtitle)}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY.map((item) => (
          <article key={item.id} className="k-panel flex flex-col gap-3 p-3">
            <Link
              to={item.route}
              className="group relative block overflow-hidden rounded-md border-2 border-border-strong bg-surface-alt shadow-pop-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              aria-label={`${pick(item.title)} — ${pick(UI.openPreview)}`}
            >
              {item.screenshot ? (
                <img
                  src={SCREENSHOTS[item.screenshot]}
                  alt={pick(item.title)}
                  loading="lazy"
                  decoding="async"
                  width={1440}
                  height={900}
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <div
                  aria-hidden
                  className="flex aspect-[16/10] w-full flex-col gap-2 bg-surface-alt p-3"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-sm border-2 border-border-strong bg-accent" />
                    <span className="h-2 w-16 rounded-full bg-border/25" />
                    <span className="ml-auto h-3 w-12 rounded-sm border-2 border-border-strong bg-surface" />
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="flex flex-col gap-1 rounded-md border-2 border-border bg-surface p-2 shadow-pop-sm"
                      >
                        <span className="h-1.5 w-8 rounded-full bg-border/25" />
                        <span className="h-3 w-12 rounded-sm bg-accent/70" />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 rounded-md border-2 border-border bg-surface p-2">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-sm bg-accent-soft" />
                        <span className="h-2 flex-1 rounded-full bg-border/15" />
                        <span className="h-2 w-10 rounded-full bg-accent/30" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Link>
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 flex-col gap-0.5">
                <h3 className="font-display text-sm font-bold text-content">
                  {pick(item.title)}
                </h3>
                <p className="text-xs leading-relaxed text-content-muted">
                  {pick(item.description)}
                </p>
              </div>
              <Badge variant="accent" size="sm" className="shrink-0">
                Live
              </Badge>
            </div>
            <Link
              to={item.route}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "mt-auto w-full gap-1.5",
              )}
            >
              {pick(UI.openPreview)}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
