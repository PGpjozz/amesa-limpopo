"use client";

import { FormStatus } from "@/components/forms/form-status";
import { Input, Label, Textarea, Select } from "@/components/ui/input";

export function OlympiadRegistrationForm() {
  return (
    <FormStatus
      extraFields={{ type: "olympiad" }}
      successMessage="Registration received. AMESA Limpopo will confirm details with your school."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="schoolName">School name</Label>
          <Input id="schoolName" name="schoolName" required />
        </div>
        <div>
          <Label htmlFor="district">District</Label>
          <Input id="district" name="district" placeholder="e.g. Capricorn" />
        </div>
        <div>
          <Label htmlFor="phase">Phase</Label>
          <Select id="phase" name="phase" defaultValue="">
            <option value="">Select phase</option>
            <option value="Junior">Junior</option>
            <option value="Senior">Senior</option>
            <option value="FET">FET</option>
            <option value="Mixed">Mixed / multiple</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="contactName">Contact person</Label>
          <Input id="contactName" name="contactName" required />
        </div>
        <div>
          <Label htmlFor="contactEmail">Email</Label>
          <Input id="contactEmail" name="contactEmail" type="email" required />
        </div>
        <div>
          <Label htmlFor="contactPhone">Phone</Label>
          <Input id="contactPhone" name="contactPhone" />
        </div>
        <div>
          <Label htmlFor="learnerCount">Estimated learners</Label>
          <Input id="learnerCount" name="learnerCount" type="number" min={1} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea id="notes" name="notes" placeholder="Optional additional information" />
        </div>
      </div>
    </FormStatus>
  );
}
