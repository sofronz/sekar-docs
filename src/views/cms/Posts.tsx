import * as React from "react";
import { useNavigate } from "react-router-dom";
import {
  Badge,
  Button,
  DataTable,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  MetricCard,
  useToast,
  type BadgeProps,
  type DataTableColumn,
  type DataTableFilter,
} from "@sofronzz/sekar-ui";
import {
  Edit,
  Eye,
  FileText,
  MoreHorizontal,
  Plus,
  Trash,
  TrendingUp,
} from "@sofronzz/sekar-ui";
import {
  CATEGORIES,
  POSTS,
  POST_STATUSES,
  type CmsPost,
  type PostStatus,
} from "../../data/cms";
import { useLanguage, type Language, type MessageKey } from "../../i18n";

const STATUS_VARIANT: Record<PostStatus, BadgeProps["variant"]> = {
  published: "success",
  draft: "pending",
  scheduled: "info",
};

/** Format tanggal sesuai bahasa aktif. */
function formatDate(iso: string, lang: Language): string {
  return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "id-ID", {
    dateStyle: "medium",
  }).format(new Date(iso));
}

/** Format jumlah tampilan dengan pemisah ribuan. */
function formatNumber(value: number, lang: Language): string {
  return new Intl.NumberFormat(lang === "en" ? "en-US" : "id-ID").format(value);
}

/**
 * Halaman daftar artikel CMS.
 *
 * Menampilkan metrik ringkas, DataTable dengan pencarian & filter status,
 * aksi baris (edit/lihat/hapus), dan tombol untuk menulis artikel baru.
 */
export function CmsPosts() {
  const { t, pick, lang } = useLanguage();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [posts, setPosts] = React.useState<CmsPost[]>(POSTS);

  const categoryName = (id: string) => {
    const category = CATEGORIES.find((item) => item.id === id);
    return category ? pick(category.name) : id;
  };

  const removePost = (post: CmsPost) => {
    setPosts((prev) => prev.filter((item) => item.id !== post.id));
    toast({ title: t("cms.deletedToast") });
  };

  const columns: DataTableColumn<CmsPost>[] = [
    {
      key: "title",
      header: t("cms.colTitle"),
      accessor: (row) => pick(row.title),
      render: (row) => (
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-display text-sm font-semibold text-content">
            {pick(row.title)}
          </span>
          <span className="truncate font-mono text-[11px] text-content-muted">
            /{row.slug}
          </span>
        </div>
      ),
    },
    {
      key: "author",
      header: t("cms.colAuthor"),
      accessor: (row) => row.author,
      render: (row) => <span className="text-sm text-content-muted">{row.author}</span>,
    },
    {
      key: "categoryId",
      header: t("cms.colCategory"),
      accessor: (row) => categoryName(row.categoryId),
      render: (row) => (
        <Badge variant="neutral" size="sm">
          {categoryName(row.categoryId)}
        </Badge>
      ),
    },
    {
      key: "status",
      header: t("cms.colStatus"),
      accessor: (row) => row.status,
      render: (row) => (
        <Badge variant={STATUS_VARIANT[row.status]} size="sm">
          {t(`cms.status.${row.status}` as MessageKey)}
        </Badge>
      ),
    },
    {
      key: "views",
      header: t("cms.colViews"),
      align: "right",
      accessor: (row) => row.views,
      render: (row) => (
        <span className="k-tabular text-sm text-content">{formatNumber(row.views, lang)}</span>
      ),
    },
    {
      key: "updatedAt",
      header: t("cms.colUpdated"),
      accessor: (row) => row.updatedAt,
      render: (row) => (
        <span className="text-xs text-content-muted">{formatDate(row.updatedAt, lang)}</span>
      ),
    },
    {
      key: "actions",
      header: "",
      sortable: false,
      searchable: false,
      align: "right",
      render: (row) => (
        <div onClick={(event) => event.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label={t("cms.actionsFor", { title: pick(row.title) })}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border-2 border-transparent text-content-muted transition-colors hover:border-border-strong hover:bg-surface-alt hover:text-content focus-visible:outline-none"
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onSelect={() => navigate(`/preview/cms/posts/${row.id}`)}
              >
                <Edit className="mr-2 h-4 w-4" />
                {t("cms.edit")}
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => navigate(`/preview/cms/posts/${row.id}`)}
              >
                <Eye className="mr-2 h-4 w-4" />
                {t("cms.view")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => removePost(row)}>
                <Trash className="mr-2 h-4 w-4" />
                {t("cms.delete")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  const filters: DataTableFilter<CmsPost>[] = [
    {
      key: "status",
      label: t("cms.filterStatus"),
      options: POST_STATUSES,
      match: (row, value) => row.status === value,
    },
  ];

  const published = posts.filter((post) => post.status === "published").length;
  const drafts = posts.filter((post) => post.status === "draft").length;
  const totalViews = posts.reduce((sum, post) => sum + post.views, 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-content">{t("cms.title")}</h1>
          <p className="text-sm text-content-muted">{t("cms.subtitle")}</p>
        </div>
        <Button onClick={() => navigate("/preview/cms/posts/new")}>
          <Plus className="h-4 w-4" />
          {t("cms.newPost")}
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label={t("cms.metricTotal")}
          value={formatNumber(posts.length, lang)}
          icon={<FileText className="h-4 w-4" />}
        />
        <MetricCard
          label={t("cms.metricPublished")}
          value={formatNumber(published, lang)}
          trend="+2"
          trendDirection="up"
        />
        <MetricCard
          label={t("cms.metricDrafts")}
          value={formatNumber(drafts, lang)}
        />
        <MetricCard
          label={t("cms.metricViews")}
          value={formatNumber(totalViews, lang)}
          trend="18.4%"
          trendDirection="up"
          icon={<TrendingUp className="h-4 w-4" />}
        />
      </div>

      <div className="k-panel p-4">
        <DataTable
          columns={columns}
          data={posts}
          rowKey={(row) => row.id}
          searchable
          searchPlaceholder={t("cms.searchPlaceholder")}
          filters={filters}
          pageSize={6}
          defaultSort={{ key: "updatedAt", dir: "desc" }}
          emptyMessage={t("cms.empty")}
          onRowClick={(row) => navigate(`/preview/cms/posts/${row.id}`)}
        />
      </div>
    </div>
  );
}
