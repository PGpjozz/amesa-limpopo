import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { Select } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import {
  AdminBadge,
  AdminPageHeader,
  DemoModeBanner,
} from "@/components/admin/page-header";
import { prisma } from "@/lib/prisma";
import { formatDate, cn } from "@/lib/utils";
import { updateRegistrationStatus } from "@/lib/actions";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Registrations" };

function statusTone(status: string) {
  if (status === "NEW") return "warning" as const;
  if (status === "DONE") return "success" as const;
  return "info" as const;
}

function toCsv(rows: string[][]) {
  return rows
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");
}

export default async function AdminRegistrationsPage() {
  const [olympiads, memberships] = process.env.DATABASE_URL
    ? await Promise.all([
        prisma.olympiadRegistration.findMany({ orderBy: { createdAt: "desc" } }).catch(() => []),
        prisma.membershipInquiry.findMany({ orderBy: { createdAt: "desc" } }).catch(() => []),
      ])
    : [[], []];

  const olympiadCsv = toCsv([
    [
      "School",
      "District",
      "Contact",
      "Email",
      "Phone",
      "Learners",
      "Phase",
      "Status",
      "Created",
    ],
    ...olympiads.map((item) => [
      item.schoolName,
      item.district || "",
      item.contactName,
      item.contactEmail,
      item.contactPhone || "",
      String(item.learnerCount ?? ""),
      item.phase || "",
      item.status,
      item.createdAt.toISOString(),
    ]),
  ]);

  const membershipCsv = toCsv([
    ["Name", "Email", "Phone", "School", "Role", "Type", "Status", "Created"],
    ...memberships.map((item) => [
      item.fullName,
      item.email,
      item.phone || "",
      item.school || "",
      item.role || "",
      item.membershipType || "",
      item.status,
      item.createdAt.toISOString(),
    ]),
  ]);

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Registrations"
        description="Olympiad school registrations and membership enquiries."
      >
        {olympiads.length > 0 ? (
          <a
            href={`data:text/csv;charset=utf-8,${encodeURIComponent(olympiadCsv)}`}
            download="olympiad-registrations.csv"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Export olympiad CSV
          </a>
        ) : null}
        {memberships.length > 0 ? (
          <a
            href={`data:text/csv;charset=utf-8,${encodeURIComponent(membershipCsv)}`}
            download="membership-enquiries.csv"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Export membership CSV
          </a>
        ) : null}
      </AdminPageHeader>
      <DemoModeBanner />

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-semibold">
          Olympiad registrations ({olympiads.length})
        </h2>
        {olympiads.length === 0 ? (
          <EmptyState
            title="No olympiad registrations yet"
            description="School registrations from the Olympiads page will appear here."
          />
        ) : (
          olympiads.map((item) => (
            <Card key={item.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{item.schoolName}</p>
                    <AdminBadge tone={statusTone(item.status)}>{item.status}</AdminBadge>
                  </div>
                  <p className="text-sm text-amesa-muted">
                    {item.contactName} · {item.contactEmail}
                    {item.contactPhone ? ` · ${item.contactPhone}` : ""}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.district || "District n/a"} · {item.phase || "Phase n/a"} ·{" "}
                    {item.learnerCount ?? "?"} learners · {formatDate(item.createdAt)}
                  </p>
                  {item.notes ? <p className="mt-2 text-sm text-slate-700">{item.notes}</p> : null}
                </div>
                <form
                  action={updateRegistrationStatus.bind(null, "olympiad", item.id)}
                  className="flex items-center gap-2"
                >
                  <Select name="status" defaultValue={item.status} className="w-36">
                    <option value="NEW">New</option>
                    <option value="IN_PROGRESS">In progress</option>
                    <option value="DONE">Done</option>
                  </Select>
                  <button type="submit" className={cn(buttonVariants({ size: "sm" }))}>
                    Update
                  </button>
                </form>
              </div>
            </Card>
          ))
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-semibold">
          Membership enquiries ({memberships.length})
        </h2>
        {memberships.length === 0 ? (
          <EmptyState
            title="No membership enquiries yet"
            description="Membership interest forms from the Membership page will appear here."
          />
        ) : (
          memberships.map((item) => (
            <Card key={item.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{item.fullName}</p>
                    <AdminBadge tone={statusTone(item.status)}>{item.status}</AdminBadge>
                  </div>
                  <p className="text-sm text-amesa-muted">
                    {item.email}
                    {item.phone ? ` · ${item.phone}` : ""}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.school || "School n/a"} · {item.role || "Role n/a"} ·{" "}
                    {item.membershipType || "Type n/a"} · {formatDate(item.createdAt)}
                  </p>
                  {item.message ? (
                    <p className="mt-2 text-sm text-slate-700">{item.message}</p>
                  ) : null}
                </div>
                <form
                  action={updateRegistrationStatus.bind(null, "membership", item.id)}
                  className="flex items-center gap-2"
                >
                  <Select name="status" defaultValue={item.status} className="w-36">
                    <option value="NEW">New</option>
                    <option value="IN_PROGRESS">In progress</option>
                    <option value="DONE">Done</option>
                  </Select>
                  <button type="submit" className={cn(buttonVariants({ size: "sm" }))}>
                    Update
                  </button>
                </form>
              </div>
            </Card>
          ))
        )}
      </section>
    </div>
  );
}
