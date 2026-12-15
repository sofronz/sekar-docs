import * as React from "react";
import {
  Badge,
  Button,
  DataTable,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
  Textarea,
  useToast,
  type DataTableColumn,
} from "@sofronzz/sekar-ui";
import { Edit, MoreHorizontal, Plus, Tag, Trash } from "@sofronzz/sekar-ui";
import { CATEGORIES, POSTS, type CmsCategory } from "../../data/cms";
import { useLanguage, type Localized } from "../../i18n";

/** Buat slug URL dari teks. */
function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Dialog tambah/edit kategori. */
function CategoryDialog({
  open,
  onOpenChange,
  mode,
  initial,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "add" | "edit";
  initial?: CmsCategory;
  onSubmit: (values: { id?: string; name: Localized; slug: string; description: Localized }) => void;
}) {
  const { t, lang } = useLanguage();
  const [name, setName] = React.useState<Localized>({ id: "", en: "" });
  const [slug, setSlug] = React.useState("");
  const [description, setDescription] = React.useState<Localized>({ id: "", en: "" });

  React.useEffect(() => {
    if (!open) return;
    setName(initial?.name ?? { id: "", en: "" });
    setSlug(initial?.slug ?? "");
    setDescription(initial?.description ?? { id: "", en: "" });
  }, [open, initial]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name[lang].trim()) return;
    onSubmit({
      id: initial?.id,
      name,
      slug: slug.trim() || slugify(name[lang]),
      description,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {mode === "add" ? t("cms.categories.addTitle") : t("cms.categories.editTitle")}
          </DialogTitle>
          <DialogDescription>{t("cms.categories.dialogDesc")}</DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cms-category-name">{t("cms.categories.name")}</Label>
            <Input
              id="cms-category-name"
              value={name[lang]}
              onChange={(event) => setName((prev) => ({ ...prev, [lang]: event.target.value }))}
              placeholder={t("cms.categories.namePlaceholder")}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cms-category-slug">{t("cms.categories.slug")}</Label>
            <Input
              id="cms-category-slug"
              value={slug}
              onChange={(event) => setSlug(slugify(event.target.value))}
              className="font-mono text-xs"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cms-category-desc">{t("cms.categories.description")}</Label>
            <Textarea
              id="cms-category-desc"
              value={description[lang]}
              onChange={(event) =>
                setDescription((prev) => ({ ...prev, [lang]: event.target.value }))
              }
              placeholder={t("cms.categories.descriptionPlaceholder")}
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
              {t("cms.formCancel")}
            </Button>
            <Button type="submit">{t("cms.formSave")}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Halaman kategori CMS.
 *
 * CRUD sederhana dalam state lokal: daftar kategori + jumlah artikel per
 * kategori, dialog tambah/edit, dan aksi hapus.
 */
export function CmsCategories() {
  const { t, pick } = useLanguage();
  const { toast } = useToast();
  const [categories, setCategories] = React.useState<CmsCategory[]>(CATEGORIES);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<CmsCategory | undefined>(undefined);

  const postCount = (categoryId: string) =>
    POSTS.filter((post) => post.categoryId === categoryId).length;

  const openAdd = () => {
    setEditing(undefined);
    setDialogOpen(true);
  };

  const openEdit = (category: CmsCategory) => {
    setEditing(category);
    setDialogOpen(true);
  };

  const upsert = (values: {
    id?: string;
    name: Localized;
    slug: string;
    description: Localized;
  }) => {
    if (values.id) {
      setCategories((prev) =>
        prev.map((category) =>
          category.id === values.id
            ? { ...category, name: values.name, slug: values.slug, description: values.description }
            : category,
        ),
      );
    } else {
      setCategories((prev) => [
        ...prev,
        {
          id: `cat-${Date.now()}`,
          name: values.name,
          slug: values.slug,
          description: values.description,
        },
      ]);
    }
    toast({ title: t("cms.categories.savedToast") });
  };

  const remove = (category: CmsCategory) => {
    setCategories((prev) => prev.filter((item) => item.id !== category.id));
    toast({ title: t("cms.categories.deletedToast") });
  };

  const columns: DataTableColumn<CmsCategory>[] = [
    {
      key: "name",
      header: t("cms.categories.name"),
      accessor: (row) => pick(row.name),
      render: (row) => (
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-border bg-surface-alt text-accent-strong">
            <Tag className="h-4 w-4" />
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-display text-sm font-semibold text-content">
              {pick(row.name)}
            </span>
            <span className="truncate font-mono text-[11px] text-content-muted">
              /{row.slug}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "description",
      header: t("cms.categories.description"),
      accessor: (row) => pick(row.description),
      render: (row) => (
        <span className="text-sm text-content-muted">{pick(row.description)}</span>
      ),
    },
    {
      key: "posts",
      header: t("cms.categories.posts"),
      align: "center",
      accessor: (row) => postCount(row.id),
      render: (row) => (
        <Badge variant="neutral" size="sm">
          {postCount(row.id)}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "",
      sortable: false,
      searchable: false,
      align: "right",
      render: (row) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label={t("cms.categories.actionsFor", { name: pick(row.name) })}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border-2 border-transparent text-content-muted transition-colors hover:border-border-strong hover:bg-surface-alt hover:text-content focus-visible:outline-none"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => openEdit(row)}>
              <Edit className="mr-2 h-4 w-4" />
              {t("cms.edit")}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={(event) => {
                event.preventDefault();
                remove(row);
              }}
            >
              <Trash className="mr-2 h-4 w-4" />
              {t("cms.delete")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-content">
            {t("cms.categories.title")}
          </h1>
          <p className="text-sm text-content-muted">{t("cms.categories.subtitle")}</p>
        </div>
        <Button onClick={openAdd}>
          <Plus className="h-4 w-4" />
          {t("cms.categories.add")}
        </Button>
      </div>

      <div className="k-panel p-4">
        <DataTable
          columns={columns}
          data={categories}
          rowKey={(row) => row.id}
          searchable
          pageSize={5}
          emptyMessage={t("cms.categories.empty")}
        />
      </div>

      <CategoryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={editing ? "edit" : "add"}
        initial={editing}
        onSubmit={upsert}
      />
    </div>
  );
}
