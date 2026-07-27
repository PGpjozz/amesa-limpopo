"use client";

import { useState } from "react";
import { FormStatus } from "@/components/forms/form-status";
import { Input, Label, Textarea, Select } from "@/components/ui/input";

type MembershipType = "Individual" | "Institutional" | "Associate";

export function MembershipApplicationForm() {
  const [membershipType, setMembershipType] = useState<MembershipType>("Individual");
  const [fieldPrimary, setFieldPrimary] = useState(false);
  const [fieldSecondary, setFieldSecondary] = useState(false);
  const [fieldTertiary, setFieldTertiary] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "eft">("eft");

  const fieldOfInterest = [
    fieldPrimary && "Primary",
    fieldSecondary && "Secondary",
    fieldTertiary && "Tertiary",
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <FormStatus
      extraFields={{
        type: "membership",
        membershipType,
        fieldOfInterest,
        paymentMethod: paymentMethod === "cash" ? "Postal order / Cash / Cheque" : "Internet Payment (EFT) / Bank Deposit",
      }}
      successMessage="Membership application received. Please email or fax proof of payment so your membership can be recorded."
    >
      <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">
        Complete in full and in CAPITAL LETTERS where applicable.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="membershipNumber">1. Membership Number (if renewal)</Label>
          <Input id="membershipNumber" name="membershipNumber" className="uppercase" />
        </div>
        <div>
          <Label htmlFor="region">2. Region (Province)</Label>
          <Input id="region" name="region" required className="uppercase" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="branch">Branch (if known)</Label>
          <Input id="branch" name="branch" className="uppercase" />
        </div>

        <div className="sm:col-span-2">
          <Label>3. Membership Type</Label>
          <div className="mt-2 flex flex-wrap gap-4">
            {(["Individual", "Institutional", "Associate"] as const).map((type) => (
              <label key={type} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="membershipTypeRadio"
                  checked={membershipType === type}
                  onChange={() => setMembershipType(type)}
                  className="h-4 w-4"
                />
                {type === "Associate" ? "Associate (Full-time, Pre-service Student)" : type}
              </label>
            ))}
          </div>
        </div>

        <div className="sm:col-span-2">
          <Label>4. Field of Interest</Label>
          <div className="mt-2 flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={fieldPrimary}
                onChange={(e) => setFieldPrimary(e.target.checked)}
                className="h-4 w-4"
              />
              Primary
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={fieldSecondary}
                onChange={(e) => setFieldSecondary(e.target.checked)}
                className="h-4 w-4"
              />
              Secondary
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={fieldTertiary}
                onChange={(e) => setFieldTertiary(e.target.checked)}
                className="h-4 w-4"
              />
              Tertiary
            </label>
          </div>
        </div>

        {(membershipType === "Individual" || membershipType === "Associate") && (
          <>
            <div className="sm:col-span-2">
              <p className="text-sm font-semibold text-amesa-ink">
                5. For Individual and Associate (Student) Members Only
              </p>
            </div>
            <div>
              <Label htmlFor="surname">Surname</Label>
              <Input id="surname" name="surname" required className="uppercase" />
            </div>
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" name="firstName" required className="uppercase" />
            </div>
            <div>
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" className="uppercase" />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="postalAddress">Postal Address</Label>
              <Textarea id="postalAddress" name="postalAddress" required className="uppercase" />
            </div>
            <div>
              <Label htmlFor="postalCode">Postal Code</Label>
              <Input id="postalCode" name="postalCode" required className="uppercase" />
            </div>
            <div>
              <Label htmlFor="phone">Cell/Tel No.</Label>
              <Input id="phone" name="phone" required />
            </div>
            <div>
              <Label htmlFor="fax">Fax</Label>
              <Input id="fax" name="fax" />
            </div>
            <div>
              <Label htmlFor="email">E-mail Address</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div>
              <Label htmlFor="institutionName">Name of Your Institution</Label>
              <Input id="institutionName" name="institutionName" className="uppercase" />
            </div>
          </>
        )}

        {membershipType === "Associate" && (
          <div className="sm:col-span-2">
            <Label htmlFor="studentInstitution">
              6. I hereby declare that I am a full-time, pre-service student at the following
              institution (please attach proof of registration)
            </Label>
            <Textarea
              id="studentInstitution"
              name="studentInstitution"
              required
              className="uppercase"
            />
          </div>
        )}

        {membershipType === "Institutional" && (
          <>
            <div className="sm:col-span-2">
              <p className="text-sm font-semibold text-amesa-ink">7. For Institutional Members Only</p>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="institutionalDesignation">
                Designation of person to whom correspondence should be addressed
              </Label>
              <Input
                id="institutionalDesignation"
                name="institutionalDesignation"
                required
                className="uppercase"
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="institutionalName">Name of Institution</Label>
              <Input id="institutionalName" name="institutionalName" required className="uppercase" />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="institutionalPostalAddress">Postal Address</Label>
              <Textarea
                id="institutionalPostalAddress"
                name="institutionalPostalAddress"
                required
                className="uppercase"
              />
            </div>
            <div>
              <Label htmlFor="institutionalPostalCode">Postal Code</Label>
              <Input
                id="institutionalPostalCode"
                name="institutionalPostalCode"
                required
                className="uppercase"
              />
            </div>
            <div>
              <Label htmlFor="institutionalPhone">Cell/Tel No.</Label>
              <Input id="institutionalPhone" name="institutionalPhone" required />
            </div>
            <div>
              <Label htmlFor="institutionalFax">Fax</Label>
              <Input id="institutionalFax" name="institutionalFax" />
            </div>
            <div>
              <Label htmlFor="institutionalEmail">E-mail Address</Label>
              <Input id="institutionalEmail" name="institutionalEmail" type="email" required />
            </div>
          </>
        )}

        <div className="sm:col-span-2 border-t border-amesa-border pt-4">
          <p className="text-sm font-semibold text-amesa-ink">8. Payment</p>
          <p className="mt-1 text-xs text-amesa-muted">
            You may pre-pay your subscription at the current rate for up to three years.
          </p>
        </div>

        <div className="sm:col-span-2">
          <Label>Method of Payment</Label>
          <div className="mt-2 space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={paymentMethod === "cash"}
                onChange={() => setPaymentMethod("cash")}
                className="h-4 w-4"
              />
              I enclose a postal order/cash/cheque payable to AMESA
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={paymentMethod === "eft"}
                onChange={() => setPaymentMethod("eft")}
                className="h-4 w-4"
              />
              Internet Payment (EFT) / Bank Deposit
            </label>
          </div>
        </div>
        <div>
          <Label htmlFor="paymentAmount">Amount (R)</Label>
          <Input id="paymentAmount" name="paymentAmount" type="number" min={0} step="0.01" required />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">Additional notes (optional)</Label>
          <Textarea id="message" name="message" />
        </div>
      </div>
    </FormStatus>
  );
}
