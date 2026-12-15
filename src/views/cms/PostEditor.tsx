import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ContentState,
  Input,
  Label,
  RichTextEditor,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  useToast,
} from "@sofronzz/sekar-ui";
import { Check, ChevronLeft } from "@sofronzz/sekar-ui";
import {
  CATEGORIES,
  POST_STATUSES,
  findPost,
  type PostStatus,
} from "../../data/cms";
import { useLanguage, type Localized, type MessageKey } from "../../i18n";

/** Buat slug URL dari teks judul. */
function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Ambil teks polos dari HTML untuk hitungan karakter. */
function plainText(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * Halaman editor artikel CMS.
 *
 * Mendukung mode "baru" (`/preview/cms/posts/new`) dan edit
 * (`/preview/cms/posts/:postId`). Konten ditulis memakai `RichTextEditor`
 * dari library dan dipreview langsung dengan class `.k-prose`.
 */
export function CmsPostEditor() {
  const { postId } = useParams<{ postId?: string }>();
  const navigate = useNavigate();
  const { t, pick, lang } = useLanguage();
  const { toast } = useToast();

  const isNew = !postId || postId === "new";
  const existing = isNew ? undefined : findPost(postId);

  const [title, setTitle] = React.useState<Localized>(() => existing?.title ?? { id: "", en: "" });
  const [slug, setSlug] = React.useState(existing?.slug ?? "");
  const [excerpt, setExcerpt] = React.useState<Localized>(
    () => existing?.excerpt ?? { id: "", en: "" },
  );
  const [html, setHtml] = React.useState(existing?.content ?? { id: "", en: "" });
  const [categoryId, setCategoryId] = React.useState(existing?.categoryId ?? CATEGORIES[0]!.id);
  const [status, setStatus] = React.useState<PostStatus>(existing?.status ?? "draft");
  const [seoDescription, setSeoDescription] = React.useState("");

  React.useEffect(() => {
    setTitle(existing?.title ?? { id: "", en: "" });
    setSlug(existing?.slug ?? "");
    setExcerpt(existing?.excerpt ?? { id: "", en: "" });
    setHtml(existing?.content ?? { id: "", en: "" });
    setCategoryId(existing?.categoryId ?? CATEGORIES[0]!.id);
    setStatus(existing?.status ?? "draft");
    setSeoDescription("");
  }, [existing]);

  if (!isNew && !existing) {
    return (
      <div className="flex flex-col gap-4">
        <Button variant="outline" size="sm" className="self-start" onClick={() => navigate("/preview/cms/posts")}>
          <ChevronLeft className="h-4 w-4" />
          {t("cms.editor.back")}
        </Button>
        <div className="k-panel p-6">
          <ContentState
            state="empty"
            title={t("cms.postNotFoundTitle")}
            description={t("cms.postNotFoundDesc")}
          />
        </div>
      </div>
    );
  }

  const updateLocalized = (
    setter: React.Dispatch<React.SetStateAction<Localized>>,
    value: string,
  ) => {
    setter((prev) => ({ ...prev, [lang]: value }));
  };

  const handleTitleChange = (value: string) => {
    updateLocalized(setTitle, value);
    if (isNew || slug === "") setSlug(slugify(value));
  };

  const save = (nextStatus: PostStatus) => {
    setStatus(nextStatus);
    toast({
      title: nextStatus === "published" ? t("cms.editor.publishedToast") : t("cms.editor.savedToast"),
    });
  };

  const currentTitle = title[lang];
  const currentExcerpt = excerpt[lang];
  const currentHtml = html[lang];
  const wordCount = plainText(currentHtml).split(/\s+/).filter(Boolean).length;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          <Button
            variant="outline"
            size="sm"
            className="self-start"
            onClick={() => navigate("/preview/cms/posts")}
          >
            <ChevronLeft className="h-4 w-4" />
            {t("cms.editor.back")}
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-content">
              {isNew ? t("cms.editor.newTitle") : t("cms.editor.editTitle")}
            </h1>
            <p className="text-sm text-content-muted">
              {isNew ? t("cms.editor.newSubtitle") : t("cms.editor.editSubtitle")}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={status === "published" ? "success" : status === "scheduled" ? "info" : "pending"} size="sm">
            {t(`cms.status.${status}` as MessageKey)}
          </Badge>
          <Button variant="outline" onClick={() => save("draft")}>
            <Check className="h-4 w-4" />
            {t("cms.editor.saveDraft")}
          </Button>
          <Button onClick={() => save("published")}>{t("cms.editor.publish")}</Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        {/* Kolom utama */}
        <div className="k-panel flex flex-col gap-4 p-4 md:p-5">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cms-post-title">{t("cms.editor.titleLabel")}</Label>
            <Input
              id="cms-post-title"
              value={currentTitle}
              onChange={(event) => handleTitleChange(event.target.value)}
              placeholder={t("cms.editor.titlePlaceholder")}
              className="h-11 font-display text-base font-semibold"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cms-post-slug">{t("cms.editor.slugLabel")}</Label>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-content-muted">/blog/</span>
              <Input
                id="cms-post-slug"
                value={slug}
                onChange={(event) => setSlug(slugify(event.target.value))}
                placeholder={t("cms.editor.slugPlaceholder")}
                className="font-mono text-xs"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="cms-post-excerpt">{t("cms.editor.excerptLabel")}</Label>
              <span className="k-tabular text-[11px] text-content-muted">
                {t("cms.editor.charCount", { count: currentExcerpt.length })}
              </span>
            </div>
            <Textarea
              id="cms-post-excerpt"
              value={currentExcerpt}
              onChange={(event) => updateLocalized(setExcerpt, event.target.value)}
              placeholder={t("cms.editor.excerptPlaceholder")}
              rows={2}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label>{t("cms.editor.contentLabel")}</Label>
              <span className="k-tabular text-[11px] text-content-muted">
                {wordCount} kata
              </span>
            </div>
            <RichTextEditor
              value={currentHtml}
              onChange={(next) => updateLocalized(setHtml, next)}
              placeholder={t("cms.editor.contentPlaceholder")}
              minHeight={280}
              aria-label={t("cms.editor.contentLabel")}
            />
          </div>
        </div>

        {/* Kolom samping */}
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("cms.editor.seoTitle")}</CardTitle>
              <CardDescription>{t("cms.editor.seoDescLabel")}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="cms-post-status">{t("cms.editor.statusLabel")}</Label>
                <Select
                  value={status}
                  onValueChange={(value) => setStatus(value as PostStatus)}
                >
                  <SelectTrigger id="cms-post-status" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {POST_STATUSES.map((value) => (
                      <SelectItem key={value} value={value}>
                        {t(`cms.status.${value}` as MessageKey)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="cms-post-category">{t("cms.editor.categoryLabel")}</Label>
                <Select value={categoryId} onValueChange={setCategoryId}>
                  <SelectTrigger id="cms-post-category" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {pick(category.name)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="cms-post-seo">{t("cms.editor.seoDescLabel")}</Label>
                <Textarea
                  id="cms-post-seo"
                  value={seoDescription}
                  onChange={(event) => setSeoDescription(event.target.value)}
                  placeholder={t("cms.editor.seoDescPlaceholder")}
                  rows={3}
                />
                <span className="k-tabular self-end text-[11px] text-content-muted">
                  {seoDescription.length}/160
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("cms.editor.previewTitle")}</CardTitle>
            </CardHeader>
            <CardContent>
              {currentHtml.replace(/<[^>]*>/g, "").trim() ? (
                <article
                  className="k-prose k-panel-inset max-h-96 overflow-y-auto rounded-md p-3"
                  dangerouslySetInnerHTML={{ __html: currentHtml }}
                />
              ) : (
                <p className="text-sm text-content-muted">{t("cms.editor.previewEmpty")}</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
