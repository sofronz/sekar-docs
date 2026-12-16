import * as React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Button,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  FileText,
  Globe,
  Layers,
  Search,
  Sparkles,
  cn,
} from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { DOC_NAV, UI } from "../content";

/** Salin teks ke clipboard dengan fallback bila Clipboard API tidak tersedia. */
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Lanjut ke fallback di bawah.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Aksi halaman docs ala shadcn: tombol "Copy Page" (split button + menu
 * View as Markdown / Open in ChatGPT / Claude / v0 / Scira) serta tombol
 * navigasi Previous/Next cepat.
 *
 * Menu AI mengirim isi Markdown halaman langsung di query agar AI bisa
 * membaca dokumentasi tanpa perlu scraping URL.
 */
export function DocsPageActions({
  markdown,
  className,
}: {
  /** Isi Markdown halaman saat ini. */
  markdown: string;
  className?: string;
}) {
  const { pick } = useLanguage();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);

  React.useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    const ok = await copyText(markdown);
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  const viewMarkdown = () => {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  const prompt = encodeURIComponent(
    `Read the following Sekar UI documentation and help me use it.\n\n${markdown}`,
  );

  const aiLinks: Array<{
    key: string;
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      key: "v0",
      label: pick(UI.docsOpenInV0),
      href: `https://v0.dev/chat?q=${prompt}`,
      icon: Layers,
    },
    {
      key: "chatgpt",
      label: pick(UI.docsOpenInChatGPT),
      href: `https://chatgpt.com/?q=${prompt}`,
      icon: Sparkles,
    },
    {
      key: "claude",
      label: pick(UI.docsOpenInClaude),
      href: `https://claude.ai/new?q=${prompt}`,
      icon: Globe,
    },
    {
      key: "scira",
      label: pick(UI.docsOpenInScira),
      href: `https://scira.app/?q=${prompt}`,
      icon: Search,
    },
  ];

  const currentIndex = DOC_NAV.findIndex((item) => item.to === pathname);
  const prev = currentIndex > 0 ? DOC_NAV[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < DOC_NAV.length - 1
      ? DOC_NAV[currentIndex + 1]
      : null;

  const iconButtonClass = "h-8 w-8 p-0";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex items-center">
        <Button
          variant="outline"
          size="sm"
          onClick={() => void copy()}
          className="gap-1.5 rounded-r-none border-r-0"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? pick(UI.copied) : pick(UI.docsCopyPage)}</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              aria-label={pick(UI.docsCopyPage)}
              className="rounded-l-none px-1.5"
            >
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem onSelect={viewMarkdown}>
              <FileText className="h-4 w-4" />
              {pick(UI.docsViewMarkdown)}
            </DropdownMenuItem>
            {aiLinks.map((link) => {
              const Icon = link.icon;
              return (
                <DropdownMenuItem key={link.key} asChild>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    <Icon className="h-4 w-4" />
                    {link.label}
                  </a>
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          aria-label={pick(UI.docsPrevious)}
          title={pick(UI.docsPrevious)}
          disabled={!prev}
          onClick={() => prev && navigate(prev.to)}
          className={iconButtonClass}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label={pick(UI.docsNext)}
          title={pick(UI.docsNext)}
          disabled={!next}
          onClick={() => next && navigate(next.to)}
          className={iconButtonClass}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
