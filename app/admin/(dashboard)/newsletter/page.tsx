import type { Metadata } from "next";
import { Suspense } from "react";
import { Card } from "@/components/ui/section";
import { EmptyState } from "@/components/ui/empty-state";
import {
  AdminPageHeader,
  DemoModeBanner,
} from "@/components/admin/page-header";
import { AdminSearchBar } from "@/components/admin/search-bar";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete";
import { deleteNewsletterSubscriber } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { formatDate, cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Newsletter" };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function AdminNewsletterPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const all = process.env.DATABASE_URL
    ? await prisma.newsletterSubscriber
        .findMany({ orderBy: { createdAt: "desc" } })
        .catch(() => [])
    : [];

  const subscribers = all.filter((item) => {
    const haystack = `${item.email} ${item.name || ""}`.toLowerCase();
    return !q || haystack.includes(q.toLowerCase());
  });

  const csv = [
    ["Email", "Name", "Subscribed"],
    ...subscribers.map((item) => [
      item.email,
      item.name || "",
      item.createdAt.toISOString(),
    ]),
  ]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Newsletter"
        description={`${all.length} subscriber${all.length === 1 ? "" : "s"} from the website footer.`}
      >
        {subscribers.length > 0 ? (
          <a
            href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`}
            download="newsletter-subscribers.csv"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Export CSV
          </a>
        ) : null}
      </AdminPageHeader>
      <DemoModeBanner />
      <Suspense fallback={null}>
        <AdminSearchBar placeholder="Search email or name…" />
      </Suspense>

      {subscribers.length === 0 ? (
        <EmptyState
          title="No subscribers yet"
          description="Newsletter signups from the public footer will appear here."
        />
      ) : (
        <div className="space-y-3">
          {subscribers.map((item) => (
            <Card
              key={item.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-amesa-ink">{item.email}</p>
                <p className="text-xs text-amesa-muted">
                  {item.name || "No name"} · Joined {formatDate(item.createdAt)}
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={`mailto:${item.email}`}
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  Email
                </a>
                {process.env.DATABASE_URL ? (
                  <ConfirmDeleteButton
                    action={deleteNewsletterSubscriber.bind(null, item.id)}
                    label="Remove"
                    confirmLabel="Confirm remove"
                  />
                ) : null}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
