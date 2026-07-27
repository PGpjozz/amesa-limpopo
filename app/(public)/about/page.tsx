import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, Container, Section, Card, SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/fade-in";
import { getHomepageContent } from "@/lib/data";
import { siteImages } from "@/lib/images";
import { aboutPageJsonLd, createPageMetadata, jsonLdScript } from "@/lib/seo";
import { BookOpen, Compass, FunctionSquare, Sigma, Triangle, Users, Award } from "lucide-react";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Learn about AMESA Limpopo — our history, mission, vision, values, and commitment to mathematics education across Limpopo Province.",
  path: "/about",
});

const values = [
  {
    icon: Award,
    title: "Excellence",
    text: "We pursue high standards in teaching, learning, and mathematical practice.",
  },
  {
    icon: Users,
    title: "Collaboration",
    text: "We strengthen mathematics education through shared expertise and networks.",
  },
  {
    icon: Triangle,
    title: "Inclusion",
    text: "Every learner and educator deserves access to quality mathematics opportunities.",
  },
  {
    icon: FunctionSquare,
    title: "Innovation",
    text: "We encourage creative pedagogy and evidence-informed classroom approaches.",
  },
];

export default async function AboutPage() {
  const home = await getHomepageContent();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          aboutPageJsonLd(
            "Learn about AMESA Limpopo — our history, mission, vision, values, and commitment to mathematics education across Limpopo Province.",
          ),
        )}
      />
      <PageHero
        eyebrow="About AMESA Limpopo"
        title="Building stronger mathematics education in Limpopo"
        description="The Association for Mathematics Education of South Africa — Limpopo (AMESA Limpopo) supports educators and learners through professional development, competitions, and community."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      <Section>
        <Container className="grid gap-10 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading title="Our history" />
            <div className="prose-amesa">
              <p>
                AMESA Limpopo is the provincial chapter of South Africa&apos;s national
                association for mathematics educators. Over the years, the chapter has grown
                into a trusted hub for workshops, olympiads, conferences, and collaboration
                among teachers across districts.
              </p>
              <p>
                From rural schools to urban centres, our programmes are designed to elevate
                classroom practice and inspire confidence in mathematics learning.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md">
              <Image
                src={siteImages.heroBanner}
                alt="AMESA Limpopo educators at a provincial event"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="p-8">
              <Sigma className="mb-3 h-6 w-6 text-amesa-primary" />
              <h2 className="font-heading text-2xl font-bold">Mission</h2>
              <p className="mt-3 leading-relaxed text-amesa-muted">
                {home.mission ||
                  "To promote quality mathematics education through professional development, research, olympiads, and collaboration among educators in Limpopo."}
              </p>
            </Card>
            <Card className="p-8">
              <Compass className="mb-3 h-6 w-6 text-amesa-accent" />
              <h2 className="font-heading text-2xl font-bold">Vision</h2>
              <p className="mt-3 leading-relaxed text-amesa-muted">
                {home.vision ||
                  "A Limpopo where every learner experiences inspiring, inclusive, and excellent mathematics education."}
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <Card className="relative overflow-hidden border-0 p-0 text-white shadow-md">
              <Image
                src={siteImages.heroConference}
                alt="Learners participating in an AMESA Limpopo olympiad"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-amesa-hero opacity-90" />
              <div className="relative p-8 md:p-10">
                <FunctionSquare className="mb-4 h-8 w-8 text-white/90" />
                <h2 className="font-heading text-2xl font-bold">
                  Why mathematics education matters
                </h2>
                <p className="mt-3 leading-relaxed text-blue-50">
                  Strong mathematics foundations unlock opportunity — in STEM careers, critical
                  thinking, and everyday problem-solving. AMESA Limpopo works to ensure learners
                  and teachers have the support they need to thrive.
                </p>
              </div>
            </Card>
          </FadeIn>
          <div>
            <SectionHeading
              title="Objectives"
              description="What we focus on every year across the province."
            />
            <ul className="grid gap-3">
              {[
                "Support continuous professional development for mathematics teachers",
                "Organise olympiads and enrichment opportunities for learners",
                "Share resources, circulars, and research-informed practice",
                "Host conferences and workshops that connect educators",
                "Advocate for quality mathematics teaching and learning",
                "Build partnerships with schools, districts, and tertiary institutions",
              ].map((item) => (
                <li key={item}>
                  <Card className="p-4 text-sm leading-relaxed text-amesa-muted">{item}</Card>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading title="Our values" align="center" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <FadeIn key={value.title} delay={i * 0.05}>
                <Card className="h-full p-6 text-center hover:shadow-md">
                  <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amesa-primary/10 text-amesa-primary">
                    <value.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading font-semibold text-amesa-ink">{value.title}</h3>
                  <p className="mt-2 text-sm text-amesa-muted">{value.text}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
