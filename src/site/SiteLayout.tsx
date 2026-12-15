import * as React from "react";
import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import { FileText, Home, Layers, Menu, SekarLogo } from "@sofronzz/sekar-ui";
import {
  Badge,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Switch,
  buttonVariants,
  cn,
} from "@sofronzz/sekar-ui";
import { Scene } from "../components/Scene";
import { useLanguage, type Localized } from "../i18n";
import { SITE, UI } from "./content";

/** Prefix route dashboard lama yang diarahkan ulang ke `/preview`. */
const LEGACY_PREFIXES = [
  "transactions",
  "users",
  "products",
  "analytics",
  "settings",
  "icons",
  "components",
  "pages",
  "mail",
];

/** Navigasi utama situs publik. */
const NAV_ITEMS: Array<{
  to: string;
  label: Localized;
  icon: React.ComponentType<{ className?: string }>;
  match: (pathname: string) => boolean;
}> = [
  {
    to: "/",
    label: UI.navHome,
    icon: Home,
    match: (pathname) => pathname === "/",
  },
  {
    to: "/docs",
    label: UI.navDocs,
    icon: FileText,
    match: (pathname) => pathname === "/docs" || pathname.startsWith("/docs/"),
  },
  {
    to: "/preview",
    label: UI.navPreview,
    icon: Layers,
    match: (pathname) => pathname === "/preview" || pathname.startsWith("/preview/"),
  },
];

/** Toggle bahasa ID/EN yang dipakai bersama di navbar & docs. */
function LanguageSwitch() {
  const { lang, setLang, pick } = useLanguage();
  return (
    <div
      className="k-panel flex items-center gap-1.5 px-2 py-1"
      role="group"
      aria-label={pick(UI.languageAria)}
    >
      <span
        className={cn(
          "font-display text-[11px] font-bold uppercase",
          lang === "id" ? "text-content" : "text-content-muted",
        )}
      >
        ID
      </span>
      <Switch
        checked={lang === "en"}
        onCheckedChange={(checked) => setLang(checked ? "en" : "id")}
        aria-label={pick(UI.languageAria)}
      />
      <span
        className={cn(
          "font-display text-[11px] font-bold uppercase",
          lang === "en" ? "text-content" : "text-content-muted",
        )}
      >
        EN
      </span>
    </div>
  );
}

/** Navbar sticky situs publik: logo, menu utama, toggle bahasa, dan CTA. */
function SiteNavbar() {
  const { pick } = useLanguage();
  const { pathname } = useLocation();

  return (
    <header className="k-panel sticky top-3 z-30 flex items-center gap-2 px-3 py-2 shadow-pop-md">
      <Link
        to="/"
        className="flex shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
      >
        <SekarLogo className="h-11 w-11 shrink-0" />
        <span className="font-display text-sm font-bold uppercase tracking-wider text-content">
          SEKAR UI
        </span>
        <Badge variant="accent" size="sm" className="hidden sm:inline-flex">
          v{SITE.version}
        </Badge>
      </Link>

      <nav aria-label="Navigasi utama" className="ml-3 hidden items-center gap-1 md:flex">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.match(pathname);
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-md border-2 px-2.5 font-display text-sm font-semibold transition-colors focus-visible:outline-none",
                active
                  ? "border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm"
                  : "border-transparent text-content-muted hover:bg-surface-alt hover:text-content",
              )}
            >
              <Icon className="h-4 w-4" />
              {pick(item.label)}
            </Link>
          );
        })}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <a
          href={SITE.npmUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden h-9 items-center rounded-md border-2 border-transparent px-2 font-display text-sm font-semibold text-content-muted transition-colors hover:bg-surface-alt hover:text-content focus-visible:outline-none sm:inline-flex"
        >
          npm
        </a>
        <a
          href={SITE.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden h-9 items-center rounded-md border-2 border-transparent px-2 font-display text-sm font-semibold text-content-muted transition-colors hover:bg-surface-alt hover:text-content focus-visible:outline-none sm:inline-flex"
        >
          GitHub
        </a>
        <LanguageSwitch />

        {/* Menu mobile */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label="Menu"
                className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-border-strong bg-surface text-content shadow-pop-sm focus-visible:outline-none"
              >
                <Menu className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Menu</DropdownMenuLabel>
              {NAV_ITEMS.map((item) => (
                <DropdownMenuItem key={item.to} asChild>
                  <Link to={item.to}>{pick(item.label)}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <a href={SITE.repoUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href={SITE.npmUrl} target="_blank" rel="noreferrer">
                  npm
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

/** Footer situs publik dengan tautan cepat. */
function SiteFooter() {
  const { pick } = useLanguage();
  return (
    <footer className="k-panel mt-2 flex flex-col gap-4 p-4 md:flex-row md:items-start md:justify-between">
      <div className="flex max-w-md flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <SekarLogo className="h-9 w-9 shrink-0" />
          <span className="font-display text-sm font-bold uppercase tracking-wider text-content">
            Sekar UI
          </span>
        </div>
        <p className="text-xs text-content-muted">{pick(UI.footerTagline)}</p>
        <p className="text-[11px] uppercase tracking-wider text-content-muted">
          v{SITE.version} · MIT License · React 18+
        </p>
      </div>

      <div className="flex flex-wrap gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            {pick(UI.navDocs)}
          </span>
          <Link
            to="/docs"
            className="text-sm text-content-muted transition-colors hover:text-content"
          >
            {pick(UI.navDocs)}
          </Link>
          <Link
            to="/docs/components"
            className="text-sm text-content-muted transition-colors hover:text-content"
          >
            Components
          </Link>
          <Link
            to="/docs/theming"
            className="text-sm text-content-muted transition-colors hover:text-content"
          >
            Theming
          </Link>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            {pick(UI.navPreview)}
          </span>
          <Link
            to="/preview"
            className="text-sm text-content-muted transition-colors hover:text-content"
          >
            Dashboard
          </Link>
          <Link
            to="/preview/transactions"
            className="text-sm text-content-muted transition-colors hover:text-content"
          >
            Transactions
          </Link>
          <Link
            to="/preview/analytics"
            className="text-sm text-content-muted transition-colors hover:text-content"
          >
            Analytics
          </Link>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            Links
          </span>
          <a
            href={SITE.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-content-muted transition-colors hover:text-content"
          >
            GitHub
          </a>
          <a
            href={SITE.npmUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-content-muted transition-colors hover:text-content"
          >
            npm
          </a>
          <a
            href={SITE.sponsorUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-content-muted transition-colors hover:text-content"
          >
            {pick(UI.footerDonate)}
          </a>
        </div>
      </div>
    </footer>
  );
}

/** Halaman 404 untuk situs publik. */
export function NotFoundPage() {
  const { pick } = useLanguage();
  return (
    <div className="k-panel flex flex-col items-center gap-3 px-6 py-16 text-center">
      <span className="font-display text-5xl font-bold text-accent-strong">404</span>
      <h1 className="text-2xl font-bold text-content">{pick(UI.notFoundTitle)}</h1>
      <p className="max-w-md text-sm text-content-muted">{pick(UI.notFoundDesc)}</p>
      <Link to="/" className={cn(buttonVariants({ variant: "primary", size: "md" }), "mt-2")}>
        {pick(UI.backHome)}
      </Link>
    </div>
  );
}

/**
 * Resolver route catch-all situs.
 *
 * Route dashboard lama (sebelum pindah ke `/preview`) diarahkan ulang otomatis
 * agar bookmark lama tetap bekerja; selain itu tampilkan halaman 404.
 */
export function LegacyOrNotFound() {
  const location = useLocation();
  const first = location.pathname.split("/")[1] ?? "";
  if (LEGACY_PREFIXES.includes(first)) {
    return <Navigate to={`/preview${location.pathname}${location.search}`} replace />;
  }
  return <NotFoundPage />;
}

/**
 * Layout situs publik: background `<Scene />`, navbar sticky, konten, footer.
 *
 * Juga mereset scroll ke atas setiap kali path berubah agar navigasi antar
 * halaman situs terasa seperti pindah halaman biasa.
 */
export function SiteLayout() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div className="relative min-h-screen p-3 md:p-4">
      <Scene />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-4">
        <SiteNavbar />
        <main>
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
