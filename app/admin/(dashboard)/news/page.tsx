import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  AdminBadge,
  AdminPageHeader,
  DemoModeBanner,
} from "@/components/admin/page-header";
import {
  AdminListSummary,
  AdminTable,
  AdminTableBody,
  AdminTableCell,
  AdminTableHead,
  AdminTableHeadCell,
  AdminTableRow,
  AdminTableWrap,
} from "@/components/admin/admin-table";
import { AdminSearchBar } from "@/components/admin/search-bar";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { SortLink } from "@/components/admin/sort-link";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete";
import { deleteNews } from "@/lib/actions";
import { formatDate, cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { getAllNews } from "@/lib/data";
import { matchesQuery, parseSortDir, sortRows, parsePage, paginateArray } from "@/lib/admin-list";

export const metadata: Metadata = { title: "Manage News" };

type Props = { searchParams: Promise<{ q?: string; status?: string; sort?: string; dir?: string; page?: string }> };

export default async function AdminNewsPage({ searchParams }: Props) {
  const { q = "", status = "all", sort, dir: dirParam, page: pageParam } = await searchParams;
  const dir = parseSortDir(dirParam);

  const all = process.env.DATABASE_URL
    ? await prisma.news.findMany({ orderBy: { createdAt: "desc" } }).catch(() => getAllNews())
    : await getAllNews();

  const filtered = all.filter((item) => {
    const matchesStatus =
      status === "all" ||
      (status === "published" && item.published) ||
      (status === "draft" && !item.published);
    return (
      matchesQuery(`${item.title} ${item.excerpt || ""} ${item.author}`, q) && matchesStatus
    );
  });

  const sorted = sortRows(
    filtered,
    sort,
    dir,
    {
      title: (i) => i.title,
      author: (i) => i.author,
      publishedAt: (i) => i.publishedAt ?? i.createdAt,
      createdAt: (i) => i.createdAt,
      published: (i) => (i.published ? 1 : 0),
    },
    "createdAt",
  );

  const paged = paginateArray(sorted, parsePage(pageParam));

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="News"
        description="Create and manage announcements for schools and members."
        actionHref="/admin/news/new"
        actionLabel="Add news"
      />
      <DemoModeBanner />
      <Suspense fallback={null}>
        <AdminSearchBar
          placeholder="Search news titles, excerpts, authors…"
          filters={[
            {
              name: "status",
              label: "All statuses",
              options: [
                { value: "published", label: "Published" },
                { value: "draft", label: "Drafts" },
              ],
            },
          ]}
        />
      </Suspense>

      <AdminListSummary from={paged.from} to={paged.to} total={paged.total} />

      {paged.total === 0 ? (
        <EmptyState
          title="No articles found"
          description="Try another search, or create a new news article."
          actionHref="/admin/news/new"
          actionLabel="Add news"
        />
      ) : (
        <>
        <AdminTableWrap>
          <AdminTable>
            <AdminTableHead>
              <tr>
                <AdminTableHeadCell>
                  <Suspense fallback="Title">
                    <SortLink field="title" label="Title" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Author">
                    <SortLink field="author" label="Author" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Status">
                    <SortLink field="published" label="Status" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Date">
                    <SortLink field="publishedAt" label="Date" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>Actions</AdminTableHeadCell>
              </tr>
            </AdminTableHead>
            <AdminTableBody>
              {paged.items.map((item) => (
                <AdminTableRow key={item.id} highlight={!item.published}>
                  <AdminTableCell className="max-w-xs font-medium">{item.title}</AdminTableCell>
                  <AdminTableCell className="text-amesa-muted">{item.author}</AdminTableCell>
                  <AdminTableCell>
                    <AdminBadge tone={item.published ? "success" : "warning"}>
                      {item.published ? "Published" : "Draft"}
                    </AdminBadge>
                  </AdminTableCell>
                  <AdminTableCell className="whitespace-nowrap text-amesa-muted">
                    {item.publishedAt ? formatDate(item.publishedAt) : formatDate(item.createdAt)}
                  </AdminTableCell>
                  <AdminTableCell>
                    <div className="flex flex-wrap gap-1">
                      <Link
                        href={`/news/${item.slug}`}
                        target="_blank"
                        className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
                      >
                        View
                      </Link>
                      <Link
                        href={`/admin/news/${item.id}`}
                        className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                      >
                        Edit
                      </Link>
                      {process.env.DATABASE_URL ? (
                        <ConfirmDeleteButton action={deleteNews.bind(null, item.id)} />
                      ) : null}
                    </div>
                  </AdminTableCell>
                </AdminTableRow>
              ))}
            </AdminTableBody>
          </AdminTable>
        </AdminTableWrap>
        <Suspense fallback={null}>
          <AdminPagination page={paged.page} totalPages={paged.totalPages} total={paged.total} />
        </Suspense>
        </>
      )}
    </div>
  );
}
