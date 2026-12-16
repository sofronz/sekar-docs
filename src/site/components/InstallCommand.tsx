import * as React from "react";
import { Check, Copy } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { UI } from "../content";

/**
 * Salin teks ke clipboard dengan fallback bila Clipboard API tidak tersedia
 * (mis. konteks non-secure atau browser lama).
 */
async function copyToClipboard(text: string): Promise<boolean> {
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

/** Hook kecil untuk tombol copy: menampilkan status "Tersalin" sementara. */
function useCopy(text: string, timeout = 1600) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);

  React.useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copy = React.useCallback(async () => {
    const ok = await copyToClipboard(text);
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), timeout);
  }, [text, timeout]);

  return { copied, copy };
}

/**
 * Baris perintah install yang bisa langsung disalin.
 *
 * Ditampilkan di hero landing dengan gaya terminal sederhana yang konsisten
 * dengan bahasa visual Sekar.
 */
export function InstallCommand({ command }: { command: string }) {
  const { pick } = useLanguage();
  const { copied, copy } = useCopy(command);
  return (
    <div className="flex max-w-full items-center gap-2 rounded-lg border-2 border-border-strong bg-surface px-3 py-2 shadow-pop-md">
      <span aria-hidden className="font-mono text-sm font-bold text-accent-strong">
        $
      </span>
      <code className="min-w-0 flex-1 truncate font-mono text-sm text-content">{command}</code>
      <button
        type="button"
        onClick={() => void copy()}
        aria-label={pick(UI.copyAria)}
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border-2 border-border-strong bg-accent px-2.5 font-display text-micro font-semibold text-[color:var(--k-color-accent-text)] shadow-pop-sm transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop-md focus-visible:outline-none"
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        <span>{copied ? pick(UI.copied) : pick(UI.copy)}</span>
      </button>
    </div>
  );
}
