"use client";

import { useMemo, useState } from "react";
import { FormStatus } from "@/components/forms/form-status";
import { Input, Label, Textarea } from "@/components/ui/input";

function parseLearnerCount(value: string): number {
  const digits = value.replace(/\D/g, "");
  if (!digits) return 0;
  return Math.max(0, parseInt(digits, 10) || 0);
}

function normalizeLearnerInput(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  return String(parseInt(digits, 10));
}

export function OlympiadRegistrationForm({ feePerLearner = 7 }: { feePerLearner?: number }) {
  const [level1, setLevel1] = useState("");
  const [level2, setLevel2] = useState("");
  const [level3, setLevel3] = useState("");

  const level1Count = parseLearnerCount(level1);
  const level2Count = parseLearnerCount(level2);
  const level3Count = parseLearnerCount(level3);
  const totalLearners = level1Count + level2Count + level3Count;
  const totalAmount = useMemo(() => totalLearners * feePerLearner, [totalLearners, feePerLearner]);

  return (
    <FormStatus
      extraFields={{
        type: "olympiad",
        level1Count,
        level2Count,
        level3Count,
        learnerCount: totalLearners,
        totalAmount,
      }}
      successMessage="Registration received. AMESA Limpopo will confirm details with your school."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="schoolName">Name of school</Label>
          <Input id="schoolName" name="schoolName" required className="uppercase" />
        </div>
        <div>
          <Label htmlFor="circuit">Name of circuit</Label>
          <Input id="circuit" name="circuit" required className="uppercase" />
        </div>
        <div>
          <Label htmlFor="district">Name of district</Label>
          <Input id="district" name="district" required className="uppercase" />
        </div>

        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium text-amesa-ink">
            Number of learners (R{feePerLearner} per learner)
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <Label htmlFor="level1Count">Level 1</Label>
              <Input
                id="level1Count"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={level1}
                onChange={(e) => setLevel1(normalizeLearnerInput(e.target.value))}
                placeholder="0"
                aria-label="Level 1 learners"
              />
            </div>
            <div>
              <Label htmlFor="level2Count">Level 2</Label>
              <Input
                id="level2Count"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={level2}
                onChange={(e) => setLevel2(normalizeLearnerInput(e.target.value))}
                placeholder="0"
                aria-label="Level 2 learners"
              />
            </div>
            <div>
              <Label htmlFor="level3Count">Level 3</Label>
              <Input
                id="level3Count"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={level3}
                onChange={(e) => setLevel3(normalizeLearnerInput(e.target.value))}
                placeholder="0"
                aria-label="Level 3 learners"
              />
            </div>
          </div>
        </div>

        <div className="sm:col-span-2 rounded-xl border border-amesa-primary/20 bg-amesa-primary/5 p-4">
          <p className="text-sm text-amesa-muted">Total learners: {totalLearners}</p>
          <p className="mt-1 text-lg font-semibold text-amesa-ink">
            Total amount payable: R{totalAmount.toFixed(2)}
          </p>
        </div>

        <div>
          <Label htmlFor="contactName">Contact person</Label>
          <Input id="contactName" name="contactName" />
        </div>
        <div>
          <Label htmlFor="contactEmail">Email</Label>
          <Input id="contactEmail" name="contactEmail" type="email" />
        </div>
        <div>
          <Label htmlFor="contactPhone">Phone</Label>
          <Input id="contactPhone" name="contactPhone" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea id="notes" name="notes" placeholder="Optional additional information" />
        </div>
      </div>
    </FormStatus>
  );
}
