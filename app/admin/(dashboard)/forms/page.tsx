import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { updateFormSettings } from "@/lib/actions";
import { getFormSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Forms & Rates" };

export default async function AdminFormsPage() {
  const settings = await getFormSettings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Forms & Rates</h1>
        <p className="text-amesa-muted">
          Manage olympiad fees, membership subscription rates, and membership enquiry contact details.
        </p>
      </div>

      <Card className="p-6">
        <form action={updateFormSettings} className="space-y-8">
          <div>
            <h2 className="mb-4 text-lg font-semibold">Olympiad registration</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="olympiadFeePerLearner">Fee per learner (R)</Label>
                <Input
                  id="olympiadFeePerLearner"
                  name="olympiadFeePerLearner"
                  type="number"
                  min={0}
                  defaultValue={settings.olympiadFeePerLearner}
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-semibold">Membership subscription rates (2026)</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="rateIndividualSA">South Africa – Individual (R)</Label>
                <Input
                  id="rateIndividualSA"
                  name="rateIndividualSA"
                  type="number"
                  min={0}
                  defaultValue={settings.rateIndividualSA}
                />
              </div>
              <div>
                <Label htmlFor="rateInstitutionalSA">South Africa – Institutional (R)</Label>
                <Input
                  id="rateInstitutionalSA"
                  name="rateInstitutionalSA"
                  type="number"
                  min={0}
                  defaultValue={settings.rateInstitutionalSA}
                />
              </div>
              <div>
                <Label htmlFor="rateAssociateSA">South Africa – Associate / Student (R)</Label>
                <Input
                  id="rateAssociateSA"
                  name="rateAssociateSA"
                  type="number"
                  min={0}
                  defaultValue={settings.rateAssociateSA}
                />
              </div>
              <div>
                <Label htmlFor="rateIndividualAfrica">Other African Countries – Individual (ZAR)</Label>
                <Input
                  id="rateIndividualAfrica"
                  name="rateIndividualAfrica"
                  type="number"
                  min={0}
                  defaultValue={settings.rateIndividualAfrica}
                />
              </div>
              <div>
                <Label htmlFor="rateNonAfrican">Non-African Countries (USD)</Label>
                <Input
                  id="rateNonAfrican"
                  name="rateNonAfrican"
                  type="number"
                  min={0}
                  defaultValue={settings.rateNonAfrican}
                />
              </div>
              <div>
                <Label htmlFor="rateLifeMembership">Life Membership – SA Individual (R)</Label>
                <Input
                  id="rateLifeMembership"
                  name="rateLifeMembership"
                  type="number"
                  min={0}
                  defaultValue={settings.rateLifeMembership}
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-semibold">Membership enquiries contact</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="membershipPhone">Telephone</Label>
                <Input
                  id="membershipPhone"
                  name="membershipPhone"
                  defaultValue={settings.membershipPhone ?? ""}
                />
              </div>
              <div>
                <Label htmlFor="membershipFax">Fax</Label>
                <Input id="membershipFax" name="membershipFax" defaultValue={settings.membershipFax ?? ""} />
              </div>
              <div>
                <Label htmlFor="membershipEmail">Email</Label>
                <Input
                  id="membershipEmail"
                  name="membershipEmail"
                  type="email"
                  defaultValue={settings.membershipEmail ?? ""}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="membershipPostalAddress">Postal address (for cash/cheque payments)</Label>
                <Textarea
                  id="membershipPostalAddress"
                  name="membershipPostalAddress"
                  defaultValue={settings.membershipPostalAddress ?? ""}
                />
              </div>
            </div>
          </div>

          <Button type="submit">Save form settings</Button>
        </form>
      </Card>
    </div>
  );
}
