import type { Metadata } from "next";
import { Suspense } from "react";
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
import { deleteContactMessage, markMessageRead, markMessageUnread } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { matchesQuery, parseSortDir, sortRows, parsePage, paginateArray } from "@/lib/admin-list";
import { formatDate, cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Messages" };

type Props = {
  searchParams: Promise<{ q?: string; status?: string; sort?: string; dir?: string; page?: string }>;
};

export default async function AdminMessagesPage({ searchParams }: Props) {
  const { q = "", status = "all", sort, dir: dirParam, page: pageParam } = await searchParams;
  const dir = parseSortDir(dirParam);

  const all = process.env.DATABASE_URL
    ? await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }).catch(() => [])
    : [];

  const filtered = all.filter((message) => {
    const haystack = `${message.name} ${message.email} ${message.subject || ""} ${message.message}`;
    const matchesStatus =
      status === "all" ||
      (status === "unread" && !message.read) ||
      (status === "read" && message.read);
    return matchesQuery(haystack, q) && matchesStatus;
  });

  const messages = sortRows(
    filtered,
    sort,
    dir,
    {
      subject: (m) => m.subject || "",
      name: (m) => m.name,
      email: (m) => m.email,
      createdAt: (m) => m.createdAt,
      read: (m) => (m.read ? 1 : 0),
    },
    "createdAt",
  );

  const paged = paginateArray(messages, parsePage(pageParam));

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

      <AdminListSummary from={paged.from} to={paged.to} total={paged.total} />

      {paged.total === 0 ? (
        <EmptyState
          title="No messages found"
          description="Contact form submissions from the public site will appear here."
        />
      ) : (
        <>
        <AdminTableWrap>
          <AdminTable>
            <AdminTableHead>
              <tr>
                <AdminTableHeadCell>
                  <Suspense fallback="Subject">
                    <SortLink field="subject" label="Subject" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="From">
                    <SortLink field="name" label="From" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Email">
                    <SortLink field="email" label="Email" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>Preview</AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Status">
                    <SortLink field="read" label="Status" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Received">
                    <SortLink field="createdAt" label="Received" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>Actions</AdminTableHeadCell>
              </tr>
            </AdminTableHead>
            <AdminTableBody>
              {paged.items.map((message) => (
                <AdminTableRow key={message.id} highlight={!message.read}>
                  <AdminTableCell className="max-w-[200px] font-medium">
                    {message.subject || "No subject"}
                  </AdminTableCell>
                  <AdminTableCell>{message.name}</AdminTableCell>
                  <AdminTableCell>
                    <a href={`mailto:${message.email}`} className="text-amesa-accent hover:underline">
                      {message.email}
                    </a>
                  </AdminTableCell>
                  <AdminTableCell className="max-w-xs truncate text-amesa-muted">
                    {message.message}
                  </AdminTableCell>
                  <AdminTableCell>
                    <AdminBadge tone={message.read ? "neutral" : "danger"}>
                      {message.read ? "Read" : "New"}
                    </AdminBadge>
                  </AdminTableCell>
                  <AdminTableCell className="whitespace-nowrap text-amesa-muted">
                    {formatDate(message.createdAt)}
                  </AdminTableCell>
                  <AdminTableCell>
                    <div className="flex flex-wrap gap-1">
                      {message.read ? (
                        <form action={markMessageUnread.bind(null, message.id)}>
                          <button
                            type="submit"
                            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
                          >
                            Unread
                          </button>
                        </form>
                      ) : (
                        <form action={markMessageRead.bind(null, message.id)}>
                          <button type="submit" className={cn(buttonVariants({ size: "sm" }))}>
                            Read
                          </button>
                        </form>
                      )}
                      <a
                        href={`mailto:${message.email}?subject=Re: ${encodeURIComponent(message.subject || "AMESA Limpopo")}`}
                        className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                      >
                        Reply
                      </a>
                      {process.env.DATABASE_URL ? (
                        <ConfirmDeleteButton action={deleteContactMessage.bind(null, message.id)} />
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
