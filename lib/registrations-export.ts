import type { MembershipInquiry, OlympiadRegistration } from "@prisma/client";
import { buildCsv, formatCsvDate, formatCsvMoney, formatCsvTextForExcel } from "@/lib/csv";

export const REGISTRATION_STATUSES = [
  "PENDING",
  "UNDER_REVIEW",
  "APPROVED",
  "REJECTED",
] as const;

export type RegistrationStatus = (typeof REGISTRATION_STATUSES)[number];

/** Maps legacy status values to the current workflow labels. */
export function normalizeRegistrationStatus(status: string): RegistrationStatus {
  switch (status) {
    case "NEW":
      return "PENDING";
    case "IN_PROGRESS":
      return "UNDER_REVIEW";
    case "DONE":
      return "APPROVED";
    default:
      return REGISTRATION_STATUSES.includes(status as RegistrationStatus)
        ? (status as RegistrationStatus)
        : "PENDING";
  }
}

export function registrationStatusLabel(status: string) {
  const normalized = normalizeRegistrationStatus(status);
  switch (normalized) {
    case "PENDING":
      return "Pending review";
    case "UNDER_REVIEW":
      return "Under review";
    case "APPROVED":
      return "Approved";
    case "REJECTED":
      return "Rejected";
    default:
      return normalized;
  }
}

export function registrationStatusTone(status: string) {
  const normalized = normalizeRegistrationStatus(status);
  if (normalized === "PENDING") return "warning" as const;
  if (normalized === "UNDER_REVIEW") return "info" as const;
  if (normalized === "APPROVED") return "success" as const;
  return "danger" as const;
}

export function isPendingRegistration(status: string) {
  const normalized = normalizeRegistrationStatus(status);
  return normalized === "PENDING" || normalized === "UNDER_REVIEW";
}

const OLYMPIAD_HEADERS = [
  "ID",
  "Submitted At",
  "Status",
  "Reviewed At",
  "Admin Notes",
  "School Name",
  "Circuit",
  "District",
  "Contact Name",
  "Contact Email",
  "Contact Phone",
  "Level 1 Learners",
  "Level 2 Learners",
  "Level 3 Learners",
  "Total Learners",
  "Total Amount (ZAR)",
  "Applicant Notes",
] as const;

const MEMBERSHIP_HEADERS = [
  "ID",
  "Submitted At",
  "Status",
  "Reviewed At",
  "Admin Notes",
  "Membership Number",
  "Region",
  "Branch",
  "Membership Type",
  "Field of Interest",
  "Surname",
  "First Name",
  "Title",
  "Full Name",
  "Email",
  "Phone",
  "Fax",
  "Postal Address",
  "Postal Code",
  "Institution Name",
  "Student Institution",
  "Institutional Designation",
  "Institutional Name",
  "Institutional Postal Address",
  "Institutional Postal Code",
  "Institutional Phone",
  "Institutional Fax",
  "Institutional Email",
  "Payment Method",
  "Payment Amount (ZAR)",
  "Additional Notes",
] as const;

export function olympiadToCsvRow(item: OlympiadRegistration) {
  return [
    item.id,
    formatCsvDate(item.createdAt),
    registrationStatusLabel(item.status),
    formatCsvDate(item.reviewedAt),
    item.adminNotes ?? "",
    item.schoolName,
    item.circuit ?? "",
    item.district ?? "",
    item.contactName ?? "",
    item.contactEmail ?? "",
    formatCsvTextForExcel(item.contactPhone),
    item.level1Count ?? 0,
    item.level2Count ?? 0,
    item.level3Count ?? 0,
    item.learnerCount ?? (item.level1Count ?? 0) + (item.level2Count ?? 0) + (item.level3Count ?? 0),
    formatCsvMoney(item.totalAmount),
    item.notes ?? "",
  ];
}

export function membershipToCsvRow(item: MembershipInquiry) {
  return [
    item.id,
    formatCsvDate(item.createdAt),
    registrationStatusLabel(item.status),
    formatCsvDate(item.reviewedAt),
    item.adminNotes ?? "",
    formatCsvTextForExcel(item.membershipNumber),
    item.region ?? "",
    item.branch ?? "",
    item.membershipType ?? "",
    item.fieldOfInterest ?? "",
    item.surname ?? "",
    item.firstName ?? "",
    item.title ?? "",
    item.fullName,
    item.email,
    formatCsvTextForExcel(item.phone),
    formatCsvTextForExcel(item.fax),
    item.postalAddress ?? "",
    formatCsvTextForExcel(item.postalCode),
    item.institutionName ?? "",
    item.studentInstitution ?? "",
    item.institutionalDesignation ?? "",
    item.institutionalName ?? "",
    item.institutionalPostalAddress ?? "",
    formatCsvTextForExcel(item.institutionalPostalCode),
    formatCsvTextForExcel(item.institutionalPhone),
    formatCsvTextForExcel(item.institutionalFax),
    item.institutionalEmail ?? "",
    item.paymentMethod ?? "",
    formatCsvMoney(item.paymentAmount),
    item.message ?? "",
  ];
}

export function buildOlympiadCsv(items: OlympiadRegistration[]) {
  return buildCsv([...OLYMPIAD_HEADERS], items.map(olympiadToCsvRow));
}

export function buildMembershipCsv(items: MembershipInquiry[]) {
  return buildCsv([...MEMBERSHIP_HEADERS], items.map(membershipToCsvRow));
}
