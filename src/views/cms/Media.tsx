import * as React from "react";
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  FileUpload,
  ToggleButton,
  useToast,
  type BadgeProps,
} from "@sofronzz/sekar-ui";
import { Copy, FileText, Image, Layers, Upload } from "@sofronzz/sekar-ui";
import { MEDIA, type CmsMedia, type MediaKind } from "../../data/cms";
import { useLanguage, type Language, type MessageKey } from "../../i18n";

const KIND_VARIANT: Record<MediaKind, BadgeProps["variant"]> = {
  image: "info",
  document: "accent",
  video: "warning",
};

const KIND_ICON: Record<MediaKind, React.ComponentType<{ className?: string }>> = {
  image: Image,
  document: FileText,
  video: Layers,
};

const KIND_TONE: Record<MediaKind, string> = {
  image: "bg-accent-soft",
  document: "bg-surface-alt",
  video: "bg-surface-inset",
};

/** Format ukuran file KB/MB. */
function formatSize(sizeKb: number): string {
  if (sizeKb >= 1024) return `${(sizeKb / 1024).toFixed(1)} MB`;
  return `${sizeKb} KB`;
}

/** Format tanggal medium sesuai bahasa aktif. */
function formatDate(iso: string, lang: Language): string {
  return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "id-ID", {
    dateStyle: "medium",
  }).format(new Date(iso));
}

/** Tentukan jenis media dari MIME type file. */
function kindFromFile(file: File): MediaKind {
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("video/")) return "video";
  return "document";
}

/**
 * Halaman media library CMS.
 *
 * Menampilkan grid aset (gambar/dokumen/video) dengan filter tipe, aksi salin
 * URL, dan dialog upload memakai komponen `FileUpload` dari library.
 */
export function CmsMedia() {
  const { t, lang } = useLanguage();
  const { toast } = useToast();
  const [kindFilter, setKindFilter] = React.useState<MediaKind | "all">("all");
  const [items, setItems] = React.useState<CmsMedia[]>(MEDIA);
  const [uploadOpen, setUploadOpen] = React.useState(false);
  const [pendingFiles, setPendingFiles] = React.useState<File[]>([]);

  const visibleItems = React.useMemo(
    () => (kindFilter === "all" ? items : items.filter((item) => item.kind === kindFilter)),
    [items, kindFilter],
  );

  const copyUrl = async (item: CmsMedia) => {
    try {
      await navigator.clipboard?.writeText(item.url);
    } catch {
      // Abaikan kegagalan clipboard pada demo.
    }
    toast({ title: t("cms.media.copiedToast") });
  };

  const openUpload = () => {
    setPendingFiles([]);
    setUploadOpen(true);
  };

  const confirmUpload = () => {
    if (pendingFiles.length === 0) return;
    const now = new Date().toISOString();
    const added: CmsMedia[] = pendingFiles.map((file, index) => ({
      id: `med-new-${Date.now()}-${index}`,
      name: file.name,
      kind: kindFromFile(file),
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      url: `/media/${file.name}`,
      createdAt: now,
    }));
    setItems((prev) => [...added, ...prev]);
    setUploadOpen(false);
    toast({ title: t("cms.media.uploadedToast", { count: added.length }) });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-content">{t("cms.media.title")}</h1>
          <p className="text-sm text-content-muted">{t("cms.media.subtitle")}</p>
        </div>
        <Button onClick={openUpload}>
          <Upload className="h-4 w-4" />
          {t("cms.media.upload")}
        </Button>
      </div>

      <div className="k-panel flex flex-wrap items-center gap-2 p-3">
        <ToggleButton
          pressed={kindFilter === "all"}
          onPressedChange={() => setKindFilter("all")}
        >
          {t("cms.media.all")}
        </ToggleButton>
        {(["image", "document", "video"] as MediaKind[]).map((kind) => (
          <ToggleButton
            key={kind}
            pressed={kindFilter === kind}
            onPressedChange={() => setKindFilter(kind)}
          >
            {t(`cms.media.kind.${kind}` as MessageKey)}
          </ToggleButton>
        ))}
      </div>

      {visibleItems.length === 0 ? (
        <div className="k-panel p-6 text-center text-sm text-content-muted">
          {t("cms.media.empty")}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => {
            const Icon = KIND_ICON[item.kind];
            return (
              <article key={item.id} className="k-panel flex flex-col gap-3 p-3">
                <div
                  className={`flex aspect-[4/3] items-center justify-center rounded-md border-2 border-border-strong ${KIND_TONE[item.kind]} shadow-pop-sm`}
                >
                  <Icon className="h-10 w-10 text-content-muted" />
                </div>
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-display text-sm font-semibold text-content">
                      {item.name}
                    </span>
                    <Badge variant={KIND_VARIANT[item.kind]} size="sm" className="shrink-0">
                      {t(`cms.media.kind.${item.kind}` as MessageKey)}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-content-muted">
                    {formatSize(item.sizeKb)} · {formatDate(item.createdAt, lang)}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-auto w-full"
                  onClick={() => void copyUrl(item)}
                >
                  <Copy className="h-3.5 w-3.5" />
                  {t("cms.media.copyUrl")}
                </Button>
              </article>
            );
          })}
        </div>
      )}

      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("cms.media.uploadTitle")}</DialogTitle>
            <DialogDescription>{t("cms.media.uploadDesc")}</DialogDescription>
          </DialogHeader>

          <FileUpload
            value={pendingFiles}
            onChange={setPendingFiles}
            accept="image/*,video/*,.pdf,.doc,.docx"
            multiple
            maxSizeMb={20}
            maxFiles={10}
            label={t("cms.media.uploadTitle")}
            hint={t("cms.media.uploadHint")}
            buttonLabel={t("cms.media.upload")}
            messages={{
              remove: t("cms.delete"),
              tooLarge: "{name} > {max} MB",
              invalidType: "{name} tidak didukung",
              maxFiles: "Maksimal {maxFiles} file",
            }}
          />

          <DialogFooter>
            <Button variant="outline" onClick={() => setUploadOpen(false)}>
              {t("cms.formCancel")}
            </Button>
            <Button disabled={pendingFiles.length === 0} onClick={confirmUpload}>
              {t("cms.media.upload")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
