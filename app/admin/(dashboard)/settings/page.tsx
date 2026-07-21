import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { updateSettings } from "@/lib/actions";
import { getHomepageContent, getContactInfo } from "@/lib/data";

export const metadata: Metadata = { title: "Settings" };

export default async function AdminSettingsPage() {
  const [home, contact] = await Promise.all([getHomepageContent(), getContactInfo()]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-amesa-muted">Homepage content and AMESA Limpopo contact information.</p>
      </div>

      <Card className="p-6">
        <form action={updateSettings} className="space-y-8">
          <div>
            <h2 className="mb-4 text-lg font-semibold">Homepage</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <Label htmlFor="heroHeading">Hero heading</Label>
                <Input id="heroHeading" name="heroHeading" defaultValue={home.heroHeading ?? ""} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="heroSubheading">Hero subheading</Label>
                <Textarea
                  id="heroSubheading"
                  name="heroSubheading"
                  defaultValue={home.heroSubheading ?? ""}
                />
              </div>
              <div className="md:col-span-2">
                <FileUploadField
                  name="heroImageUrl"
                  label="Hero image"
                  accept="image/*"
                  folder="homepage"
                  defaultValue={home.heroImageUrl ?? ""}
                />
              </div>
              <div>
                <Label htmlFor="heroCtaText">CTA text</Label>
                <Input id="heroCtaText" name="heroCtaText" defaultValue={home.heroCtaText ?? ""} />
              </div>
              <div>
                <Label htmlFor="heroCtaLink">CTA link</Label>
                <Input id="heroCtaLink" name="heroCtaLink" defaultValue={home.heroCtaLink ?? ""} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="mission">Mission</Label>
                <Textarea id="mission" name="mission" defaultValue={home.mission ?? ""} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="vision">Vision</Label>
                <Textarea id="vision" name="vision" defaultValue={home.vision ?? ""} />
              </div>
              <div>
                <Label htmlFor="statsMembers">Stats: members</Label>
                <Input
                  id="statsMembers"
                  name="statsMembers"
                  type="number"
                  defaultValue={home.statsMembers ?? 0}
                />
              </div>
              <div>
                <Label htmlFor="statsSchools">Stats: schools</Label>
                <Input
                  id="statsSchools"
                  name="statsSchools"
                  type="number"
                  defaultValue={home.statsSchools ?? 0}
                />
              </div>
              <div>
                <Label htmlFor="statsEvents">Stats: events</Label>
                <Input
                  id="statsEvents"
                  name="statsEvents"
                  type="number"
                  defaultValue={home.statsEvents ?? 0}
                />
              </div>
              <div>
                <Label htmlFor="statsYears">Stats: years</Label>
                <Input
                  id="statsYears"
                  name="statsYears"
                  type="number"
                  defaultValue={home.statsYears ?? 0}
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-semibold">Contact information</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" defaultValue={contact.phone ?? ""} />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" defaultValue={contact.email ?? ""} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="address">Address</Label>
                <Textarea id="address" name="address" defaultValue={contact.address ?? ""} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="mapEmbedUrl">Google Maps embed URL</Label>
                <Input
                  id="mapEmbedUrl"
                  name="mapEmbedUrl"
                  defaultValue={contact.mapEmbedUrl ?? ""}
                />
              </div>
              <div>
                <Label htmlFor="facebookUrl">Facebook</Label>
                <Input
                  id="facebookUrl"
                  name="facebookUrl"
                  defaultValue={contact.facebookUrl ?? ""}
                />
              </div>
              <div>
                <Label htmlFor="twitterUrl">Twitter / X</Label>
                <Input id="twitterUrl" name="twitterUrl" defaultValue={contact.twitterUrl ?? ""} />
              </div>
              <div>
                <Label htmlFor="youtubeUrl">YouTube</Label>
                <Input id="youtubeUrl" name="youtubeUrl" defaultValue={contact.youtubeUrl ?? ""} />
              </div>
              <div>
                <Label htmlFor="linkedinUrl">LinkedIn</Label>
                <Input
                  id="linkedinUrl"
                  name="linkedinUrl"
                  defaultValue={contact.linkedinUrl ?? ""}
                />
              </div>
            </div>
          </div>

          <Button type="submit">Save settings</Button>
        </form>
      </Card>
    </div>
  );
}
