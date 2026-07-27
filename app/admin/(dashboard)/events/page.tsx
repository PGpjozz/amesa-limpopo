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
import { deleteEvent } from "@/lib/actions";
import { formatDate, cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { getAllEvents } from "@/lib/data";
import { matchesQuery, parseSortDir, sortRows, parsePage, paginateArray } from "@/lib/admin-list";

export const metadata: Metadata = { title: "Manage Events" };

type Props = { searchParams: Promise<{ q?: string; status?: string; sort?: string; dir?: string; page?: string }> };

export default async function AdminEventsPage({ searchParams }: Props) {
  const { q = "", status = "all", sort, dir: dirParam, page: pageParam } = await searchParams;
  const dir = parseSortDir(dirParam);
  const now = new Date();

  const all = process.env.DATABASE_URL
    ? await prisma.event.findMany({ orderBy: { date: "asc" } }).catch(() => getAllEvents())
    : await getAllEvents();

  const filtered = all.filter((event) => {
    const matchesStatus =
      status === "all" ||
      (status === "published" && event.published) ||
      (status === "draft" && !event.published) ||
      (status === "upcoming" && event.date >= now) ||
      (status === "past" && event.date < now);
    return matchesQuery(`${event.title} ${event.venue || ""} ${event.description}`, q) && matchesStatus;
  });

  const sorted = sortRows(
    filtered,
    sort,
    dir,
    {
      title: (e) => e.title,
      date: (e) => e.date,
      venue: (e) => e.venue ?? "",
      published: (e) => (e.published ? 1 : 0),
    },
    "date",
  );

  const paged = paginateArray(sorted, parsePage(pageParam));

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
          placeholder="Search events, venues, descriptions…"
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

      <AdminListSummary from={paged.from} to={paged.to} total={paged.total} />

      {paged.total === 0 ? (
        <EmptyState
          title="No events found"
          description="Try another filter, or create a new event."
          actionHref="/admin/events/new"
          actionLabel="Add event"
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
                  <Suspense fallback="Date">
                    <SortLink field="date" label="Date" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Venue">
                    <SortLink field="venue" label="Venue" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>Timing</AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Status">
                    <SortLink field="published" label="Status" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>Actions</AdminTableHeadCell>
              </tr>
            </AdminTableHead>
            <AdminTableBody>
              {paged.items.map((event) => (
                <AdminTableRow key={event.id} highlight={!event.published}>
                  <AdminTableCell className="max-w-xs font-medium">{event.title}</AdminTableCell>
                  <AdminTableCell className="whitespace-nowrap">
                    {formatDate(event.date)}
                  </AdminTableCell>
                  <AdminTableCell className="max-w-[180px] truncate text-amesa-muted">
                    {event.venue || "—"}
                  </AdminTableCell>
                  <AdminTableCell>
                    <AdminBadge tone={event.date >= now ? "info" : "neutral"}>
                      {event.date >= now ? "Upcoming" : "Past"}
                    </AdminBadge>
                  </AdminTableCell>
                  <AdminTableCell>
                    <AdminBadge tone={event.published ? "success" : "warning"}>
                      {event.published ? "Published" : "Draft"}
                    </AdminBadge>
                  </AdminTableCell>
                  <AdminTableCell>
                    <div className="flex flex-wrap gap-1">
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
