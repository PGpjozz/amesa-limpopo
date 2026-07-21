import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { deleteEvent } from "@/lib/actions";
import { formatDate, cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { getAllEvents } from "@/lib/data";

export const metadata: Metadata = { title: "Manage Events" };

export default async function AdminEventsPage() {
  const events = process.env.DATABASE_URL
    ? await prisma.event.findMany({ orderBy: { date: "asc" } }).catch(() => getAllEvents())
    : await getAllEvents();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Events</h1>
          <p className="text-amesa-muted">Manage conferences, workshops, and training days.</p>
        </div>
        <Link href="/admin/events/new" className={cn(buttonVariants())}>
          Add event
        </Link>
      </div>

      <div className="space-y-3">
        {events.map((event) => (
          <Card
            key={event.id}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-semibold">{event.title}</p>
              <p className="text-xs text-amesa-muted">
                {formatDate(event.date)} · {event.published ? "Published" : "Draft"}
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/admin/events/${event.id}`}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                Edit
              </Link>
              {process.env.DATABASE_URL ? (
                <form action={deleteEvent.bind(null, event.id)}>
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
