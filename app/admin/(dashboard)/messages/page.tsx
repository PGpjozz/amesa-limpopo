import type { Metadata } from "next";
import { Suspense } from "react";
import { Card } from "@/components/ui/section";
import { EmptyState } from "@/components/ui/empty-state";
import {
  AdminBadge,
  AdminPageHeader,
  DemoModeBanner,
} from "@/components/admin/page-header";
import { AdminSearchBar } from "@/components/admin/search-bar";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete";
import { deleteContactMessage, markMessageRead, markMessageUnread } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { formatDate, cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Messages" };

type Props = { searchParams: Promise<{ q?: string; status?: string }> };

export default async function AdminMessagesPage({ searchParams }: Props) {
  const { q = "", status = "all" } = await searchParams;
  const all = process.env.DATABASE_URL
    ? await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }).catch(() => [])
    : [];

  const messages = all.filter((message) => {
    const haystack = `${message.name} ${message.email} ${message.subject || ""} ${message.message}`.toLowerCase();
    const matchesQuery = !q || haystack.includes(q.toLowerCase());
    const matchesStatus =
      status === "all" ||
      (status === "unread" && !message.read) ||
      (status === "read" && message.read);
    return matchesQuery && matchesStatus;
  });

  const unread = all.filter((m) => !m.read).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Messages"
        description={`${unread} unread · ${all.length} total contact form submissions.`}
      />
      <DemoModeBanner />
      <Suspense fallback={null}>
        <AdminSearchBar
          placeholder="Search sender, subject, or message…"
          filters={[
            {
              name: "status",
              label: "All messages",
              options: [
                { value: "unread", label: "Unread" },
                { value: "read", label: "Read" },
              ],
            },
          ]}
        />
      </Suspense>

      {messages.length === 0 ? (
        <EmptyState
          title="No messages found"
          description="Contact form submissions from the public site will appear here."
        />
      ) : (
        <div className="space-y-3">
          {messages.map((message) => (
            <Card
              key={message.id}
              className={cn("p-5", !message.read && "border-amesa-primary/40 bg-amesa-primary/5")}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold">{message.subject || "No subject"}</h2>
                  <AdminBadge tone={message.read ? "neutral" : "danger"}>
                    {message.read ? "Read" : "New"}
                  </AdminBadge>
                </div>
                <span className="text-xs text-amesa-muted">{formatDate(message.createdAt)}</span>
              </div>
              <p className="text-sm text-amesa-muted">
                From {message.name} ·{" "}
                <a className="underline" href={`mailto:${message.email}`}>
                  {message.email}
                </a>
              </p>
              <p className="mt-3 whitespace-pre-line text-sm text-slate-700">{message.message}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {message.read ? (
                  <form action={markMessageUnread.bind(null, message.id)}>
                    <button
                      type="submit"
                      className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                    >
                      Mark unread
                    </button>
                  </form>
                ) : (
                  <form action={markMessageRead.bind(null, message.id)}>
                    <button type="submit" className={cn(buttonVariants({ size: "sm" }))}>
                      Mark as read
                    </button>
                  </form>
                )}
                <a
                  href={`mailto:${message.email}?subject=Re: ${encodeURIComponent(message.subject || "AMESA Limpopo")}`}
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  Reply by email
                </a>
                {process.env.DATABASE_URL ? (
                  <ConfirmDeleteButton action={deleteContactMessage.bind(null, message.id)} />
                ) : null}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
