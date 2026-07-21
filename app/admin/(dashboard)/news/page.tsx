import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { deleteNews } from "@/lib/actions";
import { formatDate, cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { getAllNews } from "@/lib/data";

export const metadata: Metadata = { title: "Manage News" };

export default async function AdminNewsPage() {
  const news = process.env.DATABASE_URL
    ? await prisma.news.findMany({ orderBy: { createdAt: "desc" } }).catch(() => getAllNews())
    : await getAllNews();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">News</h1>
          <p className="text-amesa-muted">Create and manage blog-style articles.</p>
        </div>
        <Link href="/admin/news/new" className={cn(buttonVariants())}>
          Add news
        </Link>
      </div>

      {!process.env.DATABASE_URL ? (
        <Card className="border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Demo mode: connect <code>DATABASE_URL</code> to enable create/update/delete.
        </Card>
      ) : null}

      <div className="space-y-3">
        {news.map((item) => (
          <Card key={item.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">{item.title}</p>
              <p className="text-xs text-amesa-muted">
                {item.published ? "Published" : "Draft"} ·{" "}
                {item.publishedAt ? formatDate(item.publishedAt) : formatDate(item.createdAt)}
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/admin/news/${item.id}`}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                Edit
              </Link>
              {process.env.DATABASE_URL ? (
                <form action={deleteNews.bind(null, item.id)}>
                  <button
                    type="submit"
                    className={cn(buttonVariants({ variant: "danger", size: "sm" }))}
                  >
                    Delete
                  </button>
                </form>
              ) : null}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
