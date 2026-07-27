import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, GraduationCap, Sigma, Trophy } from "lucide-react";
import { PageHero, Container, Section, Card, SectionHeading } from "@/components/ui/section";
import { MembershipApplicationForm } from "@/components/forms/membership-application-form";
import { BankingDetailsList } from "@/components/banking/banking-details";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";
import { getBankAccounts, getFormSettings } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "Membership",
  description:
    "Join AMESA Limpopo — membership benefits, application form, subscription rates, and banking details for mathematics educators.",
  path: "/membership",
});

const benefits = [
  {
    icon: GraduationCap,
    title: "Professional learning",
    text: "Priority access to workshops, conferences, and classroom resources.",
  },
  {
    icon: Sigma,
    title: "Provincial network",
    text: "Connect with mathematics educators and subject advisors across Limpopo.",
  },
  {
    icon: Trophy,
    title: "Learner opportunities",
    text: "Support olympiads and enrichment programmes for your school community.",
  },
];

const membershipFaqs = [
  {
    question: "Who can join AMESA Limpopo?",
    answer:
      "Individual mathematics educators, institutional members (schools), and associate student members can apply through the membership form on this page.",
  },
  {
    question: "What are the current membership rates?",
    answer:
      "Subscription rates for individual, institutional, associate, and life membership are listed on this page and managed by AMESA Limpopo administrators.",
  },
  {
    question: "How do I submit proof of payment?",
    answer:
      "Complete the online application form and email or fax proof of payment using the banking details and contact information provided on this page.",
  },
];

export default async function MembershipPage() {
  const [membershipBanks, settings] = await Promise.all([
    getBankAccounts("MEMBERSHIP"),
    getFormSettings(),
  ]);

  return (
    <>
      <FaqJsonLd faqs={membershipFaqs} />
      <PageHero
        eyebrow="Membership"
        title="Join AMESA Limpopo"
        description="Become part of Limpopo's mathematics education community — and connect with the national AMESA association."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Membership", path: "/membership" },
        ]}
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
              title="AMESA Membership Application / Renewal"
              description="Complete the form in full and in CAPITAL LETTERS. Members receive circulars, event notices, and programme updates."
            />
            <ul className="space-y-3">
              {[
                "Individual, institutional, and associate (student) categories are available.",
                "You may pre-pay your subscription at the current rate for up to three years.",
                "Email or fax proof of payment so your membership can be recorded.",
                "National AMESA affiliation connects you to research and national events.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-amesa-muted">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amesa-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Card className="mt-6 p-6">
              <h3 className="font-heading text-lg font-semibold">Subscription Rates (2026)</h3>
              <ul className="mt-3 space-y-1 text-sm text-amesa-muted">
                <li>South Africa – Individual: R{settings.rateIndividualSA}</li>
                <li>South Africa – Institutional: R{settings.rateInstitutionalSA}</li>
                <li>South Africa – Associate (Student): R{settings.rateAssociateSA}</li>
                <li>Other African Countries (Individual): ZAR{settings.rateIndividualAfrica}</li>
                <li>Non-African Countries: USD{settings.rateNonAfrican}</li>
                <li>
                  Life Membership (SA Individual Members Only): R
                  {settings.rateLifeMembership.toLocaleString()}
                </li>
              </ul>
            </Card>

            <div className="mt-6">
              <BankingDetailsList accounts={membershipBanks} title="Banking Details" />
            </div>

            <Card className="mt-6 p-6">
              <h3 className="font-heading text-lg font-semibold">Enquiries</h3>
              <dl className="mt-3 space-y-1 text-sm text-amesa-muted">
                {settings.membershipPhone ? (
                  <div>
                    <dt className="inline font-medium text-amesa-ink">Telephone: </dt>
                    <dd className="inline">{settings.membershipPhone}</dd>
                  </div>
                ) : null}
                {settings.membershipFax ? (
                  <div>
                    <dt className="inline font-medium text-amesa-ink">Fax: </dt>
                    <dd className="inline">{settings.membershipFax}</dd>
                  </div>
                ) : null}
                {settings.membershipEmail ? (
                  <div>
                    <dt className="inline font-medium text-amesa-ink">Email: </dt>
                    <dd className="inline">
                      <a
                        href={`mailto:${settings.membershipEmail}`}
                        className="text-amesa-accent hover:underline"
                      >
                        {settings.membershipEmail}
                      </a>
                    </dd>
                  </div>
                ) : null}
                {settings.membershipPostalAddress ? (
                  <div className="pt-2">
                    <dt className="font-medium text-amesa-ink">
                      If paying by cash or cheque, post to:
                    </dt>
                    <dd className="mt-1 whitespace-pre-line">{settings.membershipPostalAddress}</dd>
                  </div>
                ) : null}
              </dl>
            </Card>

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
            <h2 className="font-heading text-xl font-bold text-amesa-ink">
              Membership Application / Renewal Form
            </h2>
            <p className="mt-2 mb-6 text-sm text-amesa-muted">
              Complete all required fields for your membership type and submit with proof of payment.
            </p>
            <MembershipApplicationForm />
          </Card>
        </Container>
      </Section>
    </>
  );
}
