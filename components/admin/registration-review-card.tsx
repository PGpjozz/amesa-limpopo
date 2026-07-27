import type { MembershipInquiry, OlympiadRegistration } from "@prisma/client";
import { Card } from "@/components/ui/section";
import { Label, Select, Textarea } from "@/components/ui/input";
import { AdminBadge } from "@/components/admin/page-header";
import {
  approveRegistration,
  deleteRegistration,
  markRegistrationUnderReview,
  rejectRegistration,
  updateRegistrationStatus,
} from "@/lib/actions";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, cn } from "@/lib/utils";
import {
  isPendingRegistration,
  normalizeRegistrationStatus,
  registrationStatusLabel,
  registrationStatusTone,
} from "@/lib/registrations-export";

function DetailRow({ label, value }: { label: string; value?: string | number | null }) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div className="grid gap-1 sm:grid-cols-[160px_1fr]">
      <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="text-sm text-slate-800">{value}</dd>
    </div>
  );
}

function ReviewActions({
  kind,
  id,
  status,
  defaultAdminNotes,
}: {
  kind: "olympiad" | "membership";
  id: string;
  status: string;
  defaultAdminNotes?: string | null;
}) {
  const pending = isPendingRegistration(status);

  return (
    <form className="mt-4 space-y-3 border-t border-amesa-border pt-4">
      <div>
        <Label htmlFor={`adminNotes-${id}`}>Admin notes (optional)</Label>
        <Textarea
          id={`adminNotes-${id}`}
          name="adminNotes"
          defaultValue={defaultAdminNotes ?? ""}
          placeholder="Internal notes or reason for rejection"
          rows={2}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {pending ? (
          <>
            <button
              type="submit"
              formAction={approveRegistration.bind(null, kind, id)}
              className={cn(buttonVariants({ size: "sm" }))}
            >
              Approve
            </button>
            <button
              type="submit"
              formAction={rejectRegistration.bind(null, kind, id)}
              className={cn(buttonVariants({ variant: "danger", size: "sm" }))}
            >
              Reject
            </button>
            <button
              type="submit"
              formAction={markRegistrationUnderReview.bind(null, kind, id)}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Mark under review
            </button>
          </>
        ) : null}

        <Select
          name="status"
          defaultValue={normalizeRegistrationStatus(status)}
          className="w-40"
        >
          <option value="PENDING">Pending review</option>
          <option value="UNDER_REVIEW">Under review</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </Select>
        <button
          type="submit"
          formAction={updateRegistrationStatus.bind(null, kind, id)}
          className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
        >
          Update status
        </button>
        {process.env.DATABASE_URL ? (
          <button
            type="submit"
            formAction={deleteRegistration.bind(null, kind, id)}
            className={cn(buttonVariants({ variant: "danger", size: "sm" }))}
          >
            Delete
          </button>
        ) : null}
      </div>
    </form>
  );
}

export function OlympiadReviewCard({ item }: { item: OlympiadRegistration }) {
  const totalLearners =
    item.learnerCount ?? (item.level1Count ?? 0) + (item.level2Count ?? 0) + (item.level3Count ?? 0);

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-amesa-ink">{item.schoolName}</p>
            <AdminBadge tone={registrationStatusTone(item.status)}>
              {registrationStatusLabel(item.status)}
            </AdminBadge>
          </div>
          <p className="mt-1 text-xs text-slate-500">Submitted {formatDate(item.createdAt)}</p>
          {item.reviewedAt ? (
            <p className="text-xs text-slate-500">Reviewed {formatDate(item.reviewedAt)}</p>
          ) : null}
        </div>
      </div>

      <dl className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4">
        <DetailRow label="Circuit" value={item.circuit} />
        <DetailRow label="District" value={item.district} />
        <DetailRow label="Contact" value={item.contactName} />
        <DetailRow label="Email" value={item.contactEmail} />
        <DetailRow label="Phone" value={item.contactPhone} />
        <DetailRow label="Level 1" value={item.level1Count ?? 0} />
        <DetailRow label="Level 2" value={item.level2Count ?? 0} />
        <DetailRow label="Level 3" value={item.level3Count ?? 0} />
        <DetailRow label="Total learners" value={totalLearners} />
        <DetailRow
          label="Total amount"
          value={item.totalAmount != null ? `R${item.totalAmount.toFixed(2)}` : undefined}
        />
        <DetailRow label="Notes" value={item.notes} />
        <DetailRow label="Admin notes" value={item.adminNotes} />
      </dl>

      <ReviewActions
        kind="olympiad"
        id={item.id}
        status={item.status}
        defaultAdminNotes={item.adminNotes}
      />
    </Card>
  );
}

export function MembershipReviewCard({ item }: { item: MembershipInquiry }) {
  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-amesa-ink">{item.fullName}</p>
            <AdminBadge tone={registrationStatusTone(item.status)}>
              {registrationStatusLabel(item.status)}
            </AdminBadge>
          </div>
          <p className="mt-1 text-sm text-amesa-muted">
            {item.email}
            {item.phone ? ` · ${item.phone}` : ""}
          </p>
          <p className="mt-1 text-xs text-slate-500">Submitted {formatDate(item.createdAt)}</p>
          {item.reviewedAt ? (
            <p className="text-xs text-slate-500">Reviewed {formatDate(item.reviewedAt)}</p>
          ) : null}
        </div>
      </div>

      <dl className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4">
        <DetailRow label="Membership no." value={item.membershipNumber} />
        <DetailRow label="Region" value={item.region} />
        <DetailRow label="Branch" value={item.branch} />
        <DetailRow label="Type" value={item.membershipType} />
        <DetailRow label="Field" value={item.fieldOfInterest} />
        <DetailRow label="Surname" value={item.surname} />
        <DetailRow label="First name" value={item.firstName} />
        <DetailRow label="Title" value={item.title} />
        <DetailRow label="Postal address" value={item.postalAddress} />
        <DetailRow label="Postal code" value={item.postalCode} />
        <DetailRow label="Fax" value={item.fax} />
        <DetailRow label="Institution" value={item.institutionName} />
        <DetailRow label="Student institution" value={item.studentInstitution} />
        <DetailRow label="Inst. designation" value={item.institutionalDesignation} />
        <DetailRow label="Inst. name" value={item.institutionalName} />
        <DetailRow label="Inst. address" value={item.institutionalPostalAddress} />
        <DetailRow label="Inst. postal code" value={item.institutionalPostalCode} />
        <DetailRow label="Inst. phone" value={item.institutionalPhone} />
        <DetailRow label="Inst. fax" value={item.institutionalFax} />
        <DetailRow label="Inst. email" value={item.institutionalEmail} />
        <DetailRow label="Payment method" value={item.paymentMethod} />
        <DetailRow
          label="Payment amount"
          value={item.paymentAmount != null ? `R${item.paymentAmount}` : undefined}
        />
        <DetailRow label="Applicant notes" value={item.message} />
        <DetailRow label="Admin notes" value={item.adminNotes} />
      </dl>

      <ReviewActions
        kind="membership"
        id={item.id}
        status={item.status}
        defaultAdminNotes={item.adminNotes}
      />
    </Card>
  );
}
