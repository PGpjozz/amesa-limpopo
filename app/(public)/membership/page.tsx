import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CheckCircle2, Users, BookOpen, Network } from "lucide-react";
import { PageHero, Container, Section, Card, SectionHeading } from "@/components/ui/section";
import { MembershipInquiryForm } from "@/components/forms/membership-inquiry-form";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "Membership",
  description:
    "Join AMESA Limpopo ? membership benefits, how to apply, and connection to national AMESA for mathematics educators.",
  path: "/membership",
});

const benefits = [
  {
    icon: BookOpen,
    title: "Professional learning",
    text: "Priority access to workshops, conferences, and classroom resources.",
  },
  {
    icon: Network,
    title: "Provincial network",
    text: "Connect with mathematics educators and subject advisors across Limpopo.",
  },
  {
    icon: Users,
    title: "Learner opportunities",
    text: "Support olympiads and enrichment programmes for your school community.",
  },
];

export default function MembershipPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Membership", path: "/membership" },
        ]}
      />
      <PageHero
        eyebrow="Membership"
        title="Join AMESA Limpopo"
        description="Become part of Limpopo?s mathematics education community ? and connect with the national AMESA association."
      />

      <Section>
        <Container>
          <SectionHeading
            title="Why join"
            description="Membership strengthens teaching practice and opens doors for learners."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {benefits.map((item) => (
              <Card key={item.title} className="p-6">
                <item.icon className="mb-3 h-6 w-6 text-amesa-primary" />
                <h2 className="font-heading text-lg font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm text-amesa-muted">{item.text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              title="How membership works"
              description="AMESA Limpopo is the provincial chapter of the national Association for Mathematics Education of South Africa."
            />
            <ul className="space-y-3">
              {[
                "Submit an enquiry using the form ? we will guide you on fees and documents.",
                "Individual, institutional, and student categories are available.",
                "Members receive circulars, event notices, and programme updates.",
                "National AMESA affiliation connects you to research and national events.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-amesa-muted">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amesa-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={siteConfig.nationalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline" }))}
              >
                Visit national AMESA
              </a>
              <Link
                href="/documents/membership-application-guide.pdf"
                className={cn(buttonVariants({ variant: "secondary" }))}
              >
                Membership guide (PDF)
              </Link>
            </div>
          </div>

          <Card className="p-6 md:p-8">
            <h2 className="font-heading text-xl font-bold text-amesa-ink">Membership enquiry</h2>
            <p className="mt-2 mb-6 text-sm text-amesa-muted">
              Tell us about yourself and we will follow up with application details.
            </p>
            <MembershipInquiryForm />
          </Card>
        </Container>
      </Section>
    </>
  );
}
