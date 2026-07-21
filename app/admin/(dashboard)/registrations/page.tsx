import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { Select } from "@/components/ui/input";
import { prisma } from "@/lib/prisma";
import { formatDate, cn } from "@/lib/utils";
import { updateRegistrationStatus } from "@/lib/actions";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Registrations" };

export default async function AdminRegistrationsPage() {
  const [olympiads, memberships] = process.env.DATABASE_URL
    ? await Promise.all([
        prisma.olympiadRegistration.findMany({ orderBy: { createdAt: "desc" } }).catch(() => []),
        prisma.membershipInquiry.findMany({ orderBy: { createdAt: "desc" } }).catch(() => []),
      ])
    : [[], []];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Registrations</h1>
        <p className="text-amesa-muted">
          Olympiad school registrations and membership enquiries for AMESA Limpopo.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Olympiad registrations</h2>
        {olympiads.length === 0 ? (
          <Card className="p-6 text-sm text-amesa-muted">No olympiad registrations yet.</Card>
        ) : (
          olympiads.map((item) => (
            <Card key={item.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{item.schoolName}</p>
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
        <h2 className="text-xl font-semibold">Membership enquiries</h2>
        {memberships.length === 0 ? (
          <Card className="p-6 text-sm text-amesa-muted">No membership enquiries yet.</Card>
        ) : (
          memberships.map((item) => (
            <Card key={item.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{item.fullName}</p>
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
