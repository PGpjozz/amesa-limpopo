import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Card } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  AdminBadge,
  AdminPageHeader,
  DemoModeBanner,
} from "@/components/admin/page-header";
import { AdminSearchBar } from "@/components/admin/search-bar";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete";
import { deleteNews } from "@/lib/actions";
import { formatDate, cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { getAllNews } from "@/lib/data";

export const metadata: Metadata = { title: "Manage News" };

type Props = { searchParams: Promise<{ q?: string; status?: string }> };

export default async function AdminNewsPage({ searchParams }: Props) {
  const { q = "", status = "all" } = await searchParams;
  const all = process.env.DATABASE_URL
    ? await prisma.news.findMany({ orderBy: { createdAt: "desc" } }).catch(() => getAllNews())
    : await getAllNews();

  const news = all.filter((item) => {
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q.toLowerCase()) ||
      (item.excerpt || "").toLowerCase().includes(q.toLowerCase());
    const matchesStatus =
      status === "all" ||
      (status === "published" && item.published) ||
      (status === "draft" && !item.published);
    return matchesQuery && matchesStatus;
  });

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
          placeholder="Search news titles…"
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

      {news.length === 0 ? (
        <EmptyState
          title="No articles found"
          description="Try another search, or create a new news article."
          actionHref="/admin/news/new"
          actionLabel="Add news"
        />
      ) : (
        <div className="space-y-3">
          {news.map((item) => (
            <Card
              key={item.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-amesa-ink">{item.title}</p>
                  <AdminBadge tone={item.published ? "success" : "warning"}>
                    {item.published ? "Published" : "Draft"}
                  </AdminBadge>
                </div>
                <p className="mt-1 text-xs text-amesa-muted">
                  {item.publishedAt ? formatDate(item.publishedAt) : formatDate(item.createdAt)} ·{" "}
                  {item.author}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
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
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
