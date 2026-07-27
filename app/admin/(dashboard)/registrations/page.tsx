import type { Metadata } from "next";
import Link from "next/link";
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
import {
  MembershipReviewCard,
  OlympiadReviewCard,
} from "@/components/admin/registration-review-card";
import { prisma } from "@/lib/prisma";
import { matchesQuery, parseSortDir, sortRows, adminQueryString, parsePage, paginateArray } from "@/lib/admin-list";
import {
  isPendingRegistration,
  normalizeRegistrationStatus,
  registrationStatusLabel,
  registrationStatusTone,
} from "@/lib/registrations-export";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Registrations" };

type SearchParams = {
  status?: string;
  tab?: string;
  q?: string;
  sort?: string;
  dir?: string;
  review?: string;
  page?: string;
};

export default async function AdminRegistrationsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const statusFilter = (params.status?.toUpperCase() || "ALL") as
    | "ALL"
    | "PENDING"
    | "UNDER_REVIEW"
    | "APPROVED"
    | "REJECTED";
  const activeTab = params.tab === "membership" ? "membership" : "olympiad";
  const q = params.q ?? "";
  const dir = parseSortDir(params.dir);
  const page = parsePage(params.page);

  const [olympiadsRaw, membershipsRaw] = process.env.DATABASE_URL
    ? await Promise.all([
        prisma.olympiadRegistration.findMany({ orderBy: { createdAt: "desc" } }).catch(() => []),
        prisma.membershipInquiry.findMany({ orderBy: { createdAt: "desc" } }).catch(() => []),
      ])
    : [[], []];

  const filterStatus = <T extends { status: string }>(items: T[]) =>
    statusFilter === "ALL"
      ? items
      : items.filter((item) => normalizeRegistrationStatus(item.status) === statusFilter);

  const olympiadsFiltered = filterStatus(olympiadsRaw).filter((item) =>
    matchesQuery(
      `${item.schoolName} ${item.circuit ?? ""} ${item.district ?? ""} ${item.contactName ?? ""} ${item.contactEmail ?? ""}`,
      q,
    ),
  );

  const membershipsFiltered = filterStatus(membershipsRaw).filter((item) =>
    matchesQuery(
      `${item.fullName} ${item.email} ${item.region ?? ""} ${item.membershipType ?? ""} ${item.membershipNumber ?? ""}`,
      q,
    ),
  );

  const olympiads = sortRows(
    olympiadsFiltered,
    params.sort,
    dir,
    {
      school: (i) => i.schoolName,
      circuit: (i) => i.circuit ?? "",
      district: (i) => i.district ?? "",
      learners: (i) => i.learnerCount ?? 0,
      amount: (i) => i.totalAmount ?? 0,
      status: (i) => registrationStatusLabel(i.status),
      createdAt: (i) => i.createdAt,
    },
    "createdAt",
  );

  const memberships = sortRows(
    membershipsFiltered,
    params.sort,
    dir,
    {
      name: (i) => i.fullName,
      email: (i) => i.email,
      type: (i) => i.membershipType ?? "",
      region: (i) => i.region ?? "",
      amount: (i) => i.paymentAmount ?? 0,
      status: (i) => registrationStatusLabel(i.status),
      createdAt: (i) => i.createdAt,
    },
    "createdAt",
  );

  const olympiadPaged = paginateArray(olympiads, page);
  const membershipPaged = paginateArray(memberships, page);

  const pendingOlympiads = olympiadsRaw.filter((item) => isPendingRegistration(item.status)).length;
  const pendingMemberships = membershipsRaw.filter((item) =>
    isPendingRegistration(item.status),
  ).length;

  const exportStatus = statusFilter === "ALL" ? "" : `?status=${statusFilter}`;
  const baseQuery = {
    tab: activeTab,
    status: statusFilter === "ALL" ? undefined : statusFilter,
    q: q || undefined,
    sort: params.sort,
    dir: params.dir,
    page: page > 1 ? String(page) : undefined,
  };

  const reviewOlympiad = params.review
    ? olympiadsRaw.find((item) => item.id === params.review)
    : null;
  const reviewMembership = params.review
    ? membershipsRaw.find((item) => item.id === params.review)
    : null;

  const activePaged = activeTab === "olympiad" ? olympiadPaged : membershipPaged;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Registrations"
        description="Review, approve, or reject olympiad registrations and membership applications."
      >
        {process.env.DATABASE_URL ? (
          <>
            <a
              href={`/api/admin/export/olympiads${exportStatus}`}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Export olympiad CSV
            </a>
            <a
              href={`/api/admin/export/memberships${exportStatus}`}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Export membership CSV
            </a>
          </>
        ) : null}
      </AdminPageHeader>
      <DemoModeBanner />

      <div className="flex flex-wrap gap-2 border-b border-amesa-border">
        <Link
          href={`/admin/registrations${adminQueryString({ ...baseQuery, tab: "olympiad", review: undefined })}`}
          className={cn(
            "border-b-2 px-4 py-2 text-sm font-medium transition",
            activeTab === "olympiad"
              ? "border-amesa-primary text-amesa-primary"
              : "border-transparent text-amesa-muted hover:text-amesa-ink",
          )}
        >
          Olympiad ({olympiadsRaw.length}
          {pendingOlympiads > 0 ? ` · ${pendingOlympiads} pending` : ""})
        </Link>
        <Link
          href={`/admin/registrations${adminQueryString({ ...baseQuery, tab: "membership", review: undefined })}`}
          className={cn(
            "border-b-2 px-4 py-2 text-sm font-medium transition",
            activeTab === "membership"
              ? "border-amesa-primary text-amesa-primary"
              : "border-transparent text-amesa-muted hover:text-amesa-ink",
          )}
        >
          Membership ({membershipsRaw.length}
          {pendingMemberships > 0 ? ` · ${pendingMemberships} pending` : ""})
        </Link>
      </div>

      <Suspense fallback={null}>
        <AdminSearchBar
          placeholder={
            activeTab === "olympiad"
              ? "Search school, circuit, district, contact…"
              : "Search name, email, region, membership no…"
          }
          filters={[
            {
              name: "status",
              label: "All statuses",
              options: [
                { value: "PENDING", label: "Pending review" },
                { value: "UNDER_REVIEW", label: "Under review" },
                { value: "APPROVED", label: "Approved" },
                { value: "REJECTED", label: "Rejected" },
              ],
            },
          ]}
        />
      </Suspense>

      <AdminListSummary
        from={activePaged.from}
        to={activePaged.to}
        total={activePaged.total}
      />

      {reviewOlympiad && activeTab === "olympiad" ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-amesa-ink">Reviewing registration</p>
            <Link
              href={`/admin/registrations${adminQueryString({ ...baseQuery, review: undefined })}`}
              className="text-sm text-amesa-muted hover:text-amesa-primary"
            >
              Close
            </Link>
          </div>
          <OlympiadReviewCard item={reviewOlympiad} />
        </div>
      ) : null}

      {reviewMembership && activeTab === "membership" ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-amesa-ink">Reviewing application</p>
            <Link
              href={`/admin/registrations${adminQueryString({ ...baseQuery, review: undefined })}`}
              className="text-sm text-amesa-muted hover:text-amesa-primary"
            >
              Close
            </Link>
          </div>
          <MembershipReviewCard item={reviewMembership} />
        </div>
      ) : null}

      {activeTab === "olympiad" ? (
        olympiadPaged.total === 0 ? (
          <EmptyState
            title="No olympiad registrations found"
            description="Try another search or filter, or wait for schools to register."
          />
        ) : (
          <>
            <AdminTableWrap>
            <AdminTable>
              <AdminTableHead>
                <tr>
                  <AdminTableHeadCell>
                    <Suspense fallback="School">
                      <SortLink field="school" label="School" />
                    </Suspense>
                  </AdminTableHeadCell>
                  <AdminTableHeadCell>
                    <Suspense fallback="Circuit">
                      <SortLink field="circuit" label="Circuit" />
                    </Suspense>
                  </AdminTableHeadCell>
                  <AdminTableHeadCell>
                    <Suspense fallback="District">
                      <SortLink field="district" label="District" />
                    </Suspense>
                  </AdminTableHeadCell>
                  <AdminTableHeadCell>
                    <Suspense fallback="Learners">
                      <SortLink field="learners" label="Learners" />
                    </Suspense>
                  </AdminTableHeadCell>
                  <AdminTableHeadCell>
                    <Suspense fallback="Amount">
                      <SortLink field="amount" label="Amount" />
                    </Suspense>
                  </AdminTableHeadCell>
                  <AdminTableHeadCell>
                    <Suspense fallback="Status">
                      <SortLink field="status" label="Status" />
                    </Suspense>
                  </AdminTableHeadCell>
                  <AdminTableHeadCell>
                    <Suspense fallback="Submitted">
                      <SortLink field="createdAt" label="Submitted" />
                    </Suspense>
                  </AdminTableHeadCell>
                  <AdminTableHeadCell>Actions</AdminTableHeadCell>
                </tr>
              </AdminTableHead>
              <AdminTableBody>
                {olympiadPaged.items.map((item) => {
                  const learners =
                    item.learnerCount ??
                    (item.level1Count ?? 0) + (item.level2Count ?? 0) + (item.level3Count ?? 0);
                  return (
                    <AdminTableRow
                      key={item.id}
                      highlight={params.review === item.id || isPendingRegistration(item.status)}
                    >
                      <AdminTableCell className="font-medium">{item.schoolName}</AdminTableCell>
                      <AdminTableCell>{item.circuit || "—"}</AdminTableCell>
                      <AdminTableCell>{item.district || "—"}</AdminTableCell>
                      <AdminTableCell>
                        {learners}
                        <span className="ml-1 text-xs text-amesa-muted">
                          (L1:{item.level1Count ?? 0} L2:{item.level2Count ?? 0} L3:
                          {item.level3Count ?? 0})
                        </span>
                      </AdminTableCell>
                      <AdminTableCell>
                        {item.totalAmount != null ? `R${item.totalAmount.toFixed(2)}` : "—"}
                      </AdminTableCell>
                      <AdminTableCell>
                        <AdminBadge tone={registrationStatusTone(item.status)}>
                          {registrationStatusLabel(item.status)}
                        </AdminBadge>
                      </AdminTableCell>
                      <AdminTableCell className="whitespace-nowrap text-amesa-muted">
                        {formatDate(item.createdAt)}
                      </AdminTableCell>
                      <AdminTableCell>
                        <Link
                          href={`/admin/registrations${adminQueryString({ ...baseQuery, review: item.id })}`}
                          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                        >
                          Review
                        </Link>
                      </AdminTableCell>
                    </AdminTableRow>
                  );
                })}
              </AdminTableBody>
            </AdminTable>
          </AdminTableWrap>
          <Suspense fallback={null}>
            <AdminPagination
              page={olympiadPaged.page}
              totalPages={olympiadPaged.totalPages}
              total={olympiadPaged.total}
            />
          </Suspense>
          </>
        )
      ) : membershipPaged.total === 0 ? (
        <EmptyState
          title="No membership applications found"
          description="Try another search or filter, or wait for new applications."
        />
      ) : (
        <>
        <AdminTableWrap>
          <AdminTable>
            <AdminTableHead>
              <tr>
                <AdminTableHeadCell>
                  <Suspense fallback="Name">
                    <SortLink field="name" label="Name" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Email">
                    <SortLink field="email" label="Email" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Type">
                    <SortLink field="type" label="Type" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Region">
                    <SortLink field="region" label="Region" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Amount">
                    <SortLink field="amount" label="Payment" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Status">
                    <SortLink field="status" label="Status" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Submitted">
                    <SortLink field="createdAt" label="Submitted" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>Actions</AdminTableHeadCell>
              </tr>
            </AdminTableHead>
            <AdminTableBody>
              {membershipPaged.items.map((item) => (
                <AdminTableRow
                  key={item.id}
                  highlight={params.review === item.id || isPendingRegistration(item.status)}
                >
                  <AdminTableCell className="font-medium">{item.fullName}</AdminTableCell>
                  <AdminTableCell>{item.email}</AdminTableCell>
                  <AdminTableCell>{item.membershipType || "—"}</AdminTableCell>
                  <AdminTableCell>{item.region || "—"}</AdminTableCell>
                  <AdminTableCell>
                    {item.paymentAmount != null ? `R${item.paymentAmount}` : "—"}
                  </AdminTableCell>
                  <AdminTableCell>
                    <AdminBadge tone={registrationStatusTone(item.status)}>
                      {registrationStatusLabel(item.status)}
                    </AdminBadge>
                  </AdminTableCell>
                  <AdminTableCell className="whitespace-nowrap text-amesa-muted">
                    {formatDate(item.createdAt)}
                  </AdminTableCell>
                  <AdminTableCell>
                    <Link
                      href={`/admin/registrations${adminQueryString({ ...baseQuery, review: item.id })}`}
                      className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                    >
                      Review
                    </Link>
                  </AdminTableCell>
                </AdminTableRow>
              ))}
            </AdminTableBody>
          </AdminTable>
        </AdminTableWrap>
        <Suspense fallback={null}>
          <AdminPagination
            page={membershipPaged.page}
            totalPages={membershipPaged.totalPages}
            total={membershipPaged.total}
          />
        </Suspense>
        </>
      )}
    </div>
  );
}
