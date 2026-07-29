import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Award, Calculator, CalendarDays, Trophy } from "lucide-react";
import { PageHero, Container, Section, Card, SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/fade-in";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { OlympiadRegistrationForm } from "@/components/forms/olympiad-registration-form";
import { BankingDetailsList } from "@/components/banking/banking-details";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { DocumentDownloadList } from "@/components/downloads/document-download-list";
import { OlympiadCoordinatorsList } from "@/components/olympiads/olympiad-coordinators-list";
import { getDocuments, getBankAccounts, getFormSettings, getOlympiadDistrictCoordinators } from "@/lib/data";
import { documentDownloadHref } from "@/lib/document-download";
import { siteImages } from "@/lib/images";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "Olympiads",
  description:
    "Register for the AMESA Limpopo mathematics olympiad, download previous question papers, and find training information for Limpopo schools.",
  path: "/olympiads",
  image: siteImages.heroConference,
  imageAlt: "Learners writing during an AMESA Limpopo mathematics olympiad",
  keywords: [
    "Limpopo mathematics olympiad",
    "AMESA olympiad registration",
    "maths olympiad question papers Limpopo",
    "school maths competition Limpopo",
  ],
});

const olympiadFaqs = [
  {
    question: "Who can enter the AMESA Limpopo mathematics olympiad?",
    answer:
      "Learners from Limpopo schools can participate through their school. Check the latest circular for grade ranges, dates, and registration requirements.",
  },
  {
    question: "Where do I download previous olympiad question papers?",
    answer:
      "Previous question papers are listed on the Olympiads page and in Downloads under the Question Paper category when published by administrators.",
  },
  {
    question: "How do schools register for the olympiad?",
    answer:
      "Download the current olympiad circular, then complete the school registration form on the Olympiads page. AMESA Limpopo will follow up with confirmed details.",
  },
];

const rounds = [
  {
    title: "School round",
    text: "Learners write at their schools with papers provided by AMESA Limpopo.",
  },
  {
    title: "District / provincial round",
    text: "Top performers advance to district and provincial competitions.",
  },
  {
    title: "Recognition",
    text: "Certificates, medals, and prize-giving celebrate excellence province-wide.",
  },
];

export default async function OlympiadsPage() {
  const [questionPapers, circulars, olympiadBanks, formSettings, districtCoordinators] =
    await Promise.all([
    getDocuments("QUESTION_PAPER"),
    getDocuments("CIRCULAR"),
    getBankAccounts("OLYMPIAD"),
    getFormSettings(),
    getOlympiadDistrictCoordinators(),
  ]);
  const olympiadCircular =
    circulars.find((doc) => /olympiad/i.test(doc.title) || /olympiad/i.test(doc.fileName)) ??
    circulars[0];

  return (
    <>
      <PageHero
        eyebrow="Olympiads"
        title="Challenge. Compete. Celebrate mathematics."
        description="Olympiads inspire problem-solving confidence and identify talent across Limpopo schools."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Olympiads", path: "/olympiads" },
        ]}
      />

      <Section>
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md">
              <Image
                src={siteImages.heroConference}
                alt="Learners writing during the AMESA Limpopo mathematics olympiad"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
          <div className="grid gap-6 sm:grid-cols-1">
            {[
              {
                icon: Trophy,
                title: "Learner competitions",
                text: "Structured rounds designed for junior and FET learners.",
              },
              {
                icon: Calculator,
                title: "Training support",
                text: "Workshops and previous question papers help educators prepare teams.",
              },
              {
                icon: Award,
                title: "Recognition",
                text: "Celebrate achievement through certificates and awards.",
              },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05}>
                <Card className="h-full p-6">
                  <item.icon className="mb-3 h-6 w-6 text-amesa-primary" />
                  <h2 className="font-heading text-lg font-semibold">{item.title}</h2>
                  <p className="mt-2 text-sm text-amesa-muted">{item.text}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            title="How the olympiad works"
            description="A clear pathway from classroom participation to provincial recognition."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {rounds.map((round, index) => (
              <Card key={round.title} className="p-6">
                <p className="text-sm font-semibold text-amesa-accent">Step {index + 1}</p>
                <h3 className="mt-2 text-xl font-semibold">{round.title}</h3>
                <p className="mt-2 text-sm text-amesa-muted">{round.text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="district-coordinators">
        <Container>
          <SectionHeading
            eyebrow="Contact"
            title="Limpopo AMESA Maths Olympiad District Coordinators"
            description="Reach your district coordinator for olympiad enquiries, registration support, and local competition details."
          />
          <OlympiadCoordinatorsList coordinators={districtCoordinators} />
        </Container>
      </Section>

      <Section id="question-papers">
        <Container>
          <SectionHeading
            eyebrow="Practice"
            title="Previous question papers"
            description="Download past papers for classroom practice and team preparation. New papers are added by administrators."
          />
          {questionPapers.length === 0 ? (
            <EmptyState
              title="No papers published yet"
              description="Check back soon, or contact AMESA Limpopo if you need a specific year or round."
              actionHref="/contact"
              actionLabel="Contact us"
            />
          ) : (
            <DocumentDownloadList documents={questionPapers} showCategory={false} />
          )}
          <p className="mt-4 text-sm text-amesa-muted">
            Looking for circulars and other files?{" "}
            <Link href="/downloads" className="font-medium text-amesa-accent hover:underline">
              Browse all downloads
            </Link>
            .
          </p>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="Olympiad questions"
            description="Helpful answers for Limpopo schools preparing for AMESA competitions."
          />
          <FaqJsonLd faqs={olympiadFaqs} />
          <div className="grid gap-4 md:grid-cols-3">
            {olympiadFaqs.map((faq) => (
              <Card key={faq.question} className="p-6">
                <h3 className="font-heading text-lg font-semibold text-amesa-ink">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-amesa-muted">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="register">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Register"
              title="School registration"
              description="Schools can register interest for the provincial olympiad. AMESA Limpopo will confirm dates, papers, and logistics."
            />
            <Card className="mb-6 bg-amesa-hero p-6 text-white">
              <div className="mb-2 flex items-center gap-2 text-white/85">
                <CalendarDays className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-wide">Need the circular?</span>
              </div>
              <p className="text-sm text-blue-100">
                Download the latest olympiad circular, then submit the registration form.
              </p>
              <a
                href={
                  (olympiadCircular && documentDownloadHref(olympiadCircular)) ||
                  "/documents/circular-03-2026-olympiad.pdf"
                }
                className={cn(buttonVariants({ variant: "primary" }), "mt-4")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download circular (PDF)
              </a>
            </Card>

            <BankingDetailsList accounts={olympiadBanks} title="Olympiads banking details" />
          </div>
          <Card className="p-6 md:p-8">
            <h2 className="font-heading text-xl font-bold">Registration form</h2>
            <p className="mt-2 mb-6 text-sm text-amesa-muted">
              Complete this form on behalf of your school. Fee: R{formSettings.olympiadFeePerLearner} per learner.
            </p>
            <OlympiadRegistrationForm feePerLearner={formSettings.olympiadFeePerLearner} />
          </Card>
        </Container>
      </Section>
    </>
  );
}
