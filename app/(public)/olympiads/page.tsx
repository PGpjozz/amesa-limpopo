import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Award, BookOpen, CalendarDays, Trophy } from "lucide-react";
import { PageHero, Container, Section, Card, SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/fade-in";
import { buttonVariants } from "@/components/ui/button";
import { OlympiadRegistrationForm } from "@/components/forms/olympiad-registration-form";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { siteImages } from "@/lib/images";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "Olympiads",
  description:
    "AMESA Limpopo mathematics olympiad information, school registration, training, and competition opportunities across Limpopo.",
  path: "/olympiads",
  image: siteImages.heroConference,
  imageAlt: "Learners writing during an AMESA Limpopo mathematics olympiad",
});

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

export default function OlympiadsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Olympiads", path: "/olympiads" },
        ]}
      />
      <PageHero
        eyebrow="Olympiads"
        title="Challenge. Compete. Celebrate mathematics."
        description="Olympiads inspire problem-solving confidence and identify talent across Limpopo schools."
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
                icon: BookOpen,
                title: "Training support",
                text: "Workshops and resources help educators prepare teams.",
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
              <Link
                href="/documents/circular-03-2026-olympiad.pdf"
                className={cn(buttonVariants({ variant: "primary" }), "mt-4")}
              >
                Download circular (PDF)
              </Link>
            </Card>
          </div>
          <Card className="p-6 md:p-8">
            <h2 className="font-heading text-xl font-bold">Registration form</h2>
            <p className="mt-2 mb-6 text-sm text-amesa-muted">
              Complete this form on behalf of your school. Required fields are marked.
            </p>
            <OlympiadRegistrationForm />
          </Card>
        </Container>
      </Section>
    </>
  );
}
