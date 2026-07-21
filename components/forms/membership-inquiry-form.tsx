"use client";

import { FormStatus } from "@/components/forms/form-status";
import { Input, Label, Textarea, Select } from "@/components/ui/input";

export function MembershipInquiryForm() {
  return (
    <FormStatus
      extraFields={{ type: "membership" }}
      successMessage="Membership enquiry received. AMESA Limpopo will contact you with next steps."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="fullName">Full name</Label>
          <Input id="fullName" name="fullName" required />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" />
        </div>
        <div>
          <Label htmlFor="school">School / institution</Label>
          <Input id="school" name="school" />
        </div>
        <div>
          <Label htmlFor="role">Role</Label>
          <Select id="role" name="role" defaultValue="">
            <option value="">Select role</option>
            <option value="Teacher">Teacher</option>
            <option value="HOD">HOD / Subject advisor</option>
            <option value="Lecturer">Lecturer</option>
            <option value="Student">Student teacher</option>
            <option value="Other">Other</option>
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="membershipType">Membership interest</Label>
          <Select id="membershipType" name="membershipType" defaultValue="Individual">
            <option value="Individual">Individual</option>
            <option value="Institutional">Institutional / school</option>
            <option value="Student">Student</option>
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" name="message" placeholder="Optional questions or notes" />
        </div>
      </div>
    </FormStatus>
  );
}
