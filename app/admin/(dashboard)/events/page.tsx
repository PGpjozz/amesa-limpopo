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
import { deleteEvent } from "@/lib/actions";
import { formatDate, cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { getAllEvents } from "@/lib/data";

export const metadata: Metadata = { title: "Manage Events" };

type Props = { searchParams: Promise<{ q?: string; status?: string }> };

export default async function AdminEventsPage({ searchParams }: Props) {
  const { q = "", status = "all" } = await searchParams;
  const all = process.env.DATABASE_URL
    ? await prisma.event.findMany({ orderBy: { date: "asc" } }).catch(() => getAllEvents())
    : await getAllEvents();

  const now = new Date();
  const events = all.filter((event) => {
    const matchesQuery =
      !q ||
      event.title.toLowerCase().includes(q.toLowerCase()) ||
      (event.venue || "").toLowerCase().includes(q.toLowerCase());
    const matchesStatus =
      status === "all" ||
      (status === "published" && event.published) ||
      (status === "draft" && !event.published) ||
      (status === "upcoming" && event.date >= now) ||
      (status === "past" && event.date < now);
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Events"
        description="Manage conferences, workshops, and training days."
        actionHref="/admin/events/new"
        actionLabel="Add event"
      />
      <DemoModeBanner />
      <Suspense fallback={null}>
        <AdminSearchBar
          placeholder="Search events or venues…"
          filters={[
            {
              name: "status",
              label: "All filters",
              options: [
                { value: "upcoming", label: "Upcoming" },
                { value: "past", label: "Past" },
                { value: "published", label: "Published" },
                { value: "draft", label: "Drafts" },
              ],
            },
          ]}
        />
      </Suspense>

      {events.length === 0 ? (
        <EmptyState
          title="No events found"
          description="Try another filter, or create a new event."
          actionHref="/admin/events/new"
          actionLabel="Add event"
        />
      ) : (
        <div className="space-y-3">
          {events.map((event) => (
            <Card
              key={event.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{event.title}</p>
                  <AdminBadge tone={event.published ? "success" : "warning"}>
                    {event.published ? "Published" : "Draft"}
                  </AdminBadge>
                  <AdminBadge tone={event.date >= now ? "info" : "neutral"}>
                    {event.date >= now ? "Upcoming" : "Past"}
                  </AdminBadge>
                </div>
                <p className="mt-1 text-xs text-amesa-muted">
                  {formatDate(event.date)}
                  {event.venue ? ` · ${event.venue}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/events/${event.slug}`}
                  target="_blank"
                  className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
                >
                  View
                </Link>
                <Link
                  href={`/admin/events/${event.id}`}
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  Edit
                </Link>
                {process.env.DATABASE_URL ? (
                  <ConfirmDeleteButton action={deleteEvent.bind(null, event.id)} />
                ) : null}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
