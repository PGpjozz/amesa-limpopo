import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import {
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
import { deleteNewsletterSubscriber } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { matchesQuery, parseSortDir, sortRows, parsePage, paginateArray } from "@/lib/admin-list";
import { buildCsv } from "@/lib/csv";
import { formatDate, cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Newsletter" };

type Props = { searchParams: Promise<{ q?: string; sort?: string; dir?: string; page?: string }> };

export default async function AdminNewsletterPage({ searchParams }: Props) {
  const { q = "", sort, dir: dirParam, page: pageParam } = await searchParams;
  const dir = parseSortDir(dirParam);

  const all = process.env.DATABASE_URL
    ? await prisma.newsletterSubscriber
        .findMany({ orderBy: { createdAt: "desc" } })
        .catch(() => [])
    : [];

  const filtered = all.filter((item) => matchesQuery(`${item.email} ${item.name || ""}`, q));

  const sorted = sortRows(
    filtered,
    sort,
    dir,
    {
      email: (i) => i.email,
      name: (i) => i.name ?? "",
      createdAt: (i) => i.createdAt,
    },
    "createdAt",
  );

  const paged = paginateArray(sorted, parsePage(pageParam));

  const csv = buildCsv(
    ["Email", "Name", "Subscribed"],
    sorted.map((item) => [item.email, item.name || "", item.createdAt.toISOString()]),
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Newsletter"
        description={`${all.length} subscriber${all.length === 1 ? "" : "s"} from the website footer.`}
      >
        {sorted.length > 0 ? (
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

      <AdminListSummary from={paged.from} to={paged.to} total={paged.total} />

      {paged.total === 0 ? (
        <EmptyState
          title="No subscribers found"
          description="Newsletter signups from the public footer will appear here."
        />
      ) : (
        <>
        <AdminTableWrap>
          <AdminTable>
            <AdminTableHead>
              <tr>
                <AdminTableHeadCell>
                  <Suspense fallback="Email">
                    <SortLink field="email" label="Email" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Name">
                    <SortLink field="name" label="Name" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Subscribed">
                    <SortLink field="createdAt" label="Subscribed" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>Actions</AdminTableHeadCell>
              </tr>
            </AdminTableHead>
            <AdminTableBody>
              {paged.items.map((item) => (
                <AdminTableRow key={item.id}>
                  <AdminTableCell className="font-medium">{item.email}</AdminTableCell>
                  <AdminTableCell>{item.name || "—"}</AdminTableCell>
                  <AdminTableCell className="whitespace-nowrap text-amesa-muted">
                    {formatDate(item.createdAt)}
                  </AdminTableCell>
                  <AdminTableCell>
                    <div className="flex gap-1">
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
                          confirmLabel="Confirm"
                        />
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
