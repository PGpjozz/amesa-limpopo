import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero, Container, Section, Card } from "@/components/ui/section";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy",
  description:
    "Privacy notice for AMESA Limpopo website visitors and members under South Africa POPIA.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]}
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy notice"
        description="How AMESA Limpopo collects and protects personal information under South Africa’s POPIA."
      />
      <Section>
        <Container className="max-w-3xl">
          <Card className="prose-amesa space-y-4 p-8">
            <p>
              <strong>{siteConfig.name}</strong> ({siteConfig.fullName}) respects your privacy.
              This notice explains what information we collect through this website and how we use
              it.
            </p>
            <h2>Information we collect</h2>
            <p>We may collect:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Contact details you submit via forms (name, email, phone, school)</li>
              <li>Olympiad registration and membership enquiry details</li>
              <li>Newsletter email addresses</li>
              <li>Basic technical logs needed to operate and secure the site</li>
            </ul>
            <h2>How we use information</h2>
            <p>We use personal information only to:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Respond to enquiries and administer programmes</li>
              <li>Process olympiad and membership requests</li>
              <li>Send updates you have opted into</li>
              <li>Improve website reliability and security</li>
            </ul>
            <h2>Sharing</h2>
            <p>
              We do not sell personal information. Information may be shared with committee
              members responsible for follow-up, or with service providers who host this website,
              under appropriate safeguards.
            </p>
            <h2>Your rights</h2>
            <p>
              Under POPIA you may request access to, correction of, or deletion of your personal
              information, subject to legal limits. Contact us at{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
            <h2>Contact</h2>
            <p>
              For privacy questions, email {siteConfig.email} or use our{" "}
              <Link href="/contact">contact form</Link>.
            </p>
            <p className="text-sm text-amesa-muted">Last updated: July 2026</p>
          </Card>
        </Container>
      </Section>
    </>
  );
}
