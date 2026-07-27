import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calculator,
  FileText,
  GraduationCap,
  Puzzle,
  Shapes,
  Sigma,
  Trophy,
  Users,
} from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { MathHeroPattern, MathTagline } from "@/components/ui/math-pattern";
import { buttonVariants } from "@/components/ui/button";
import { Card, Container, Section, SectionHeading } from "@/components/ui/section";
import {
  getHomepageContent,
  getLatestNews,
  getUpcomingEvents,
  getDocuments,
  getGalleryImages,
} from "@/lib/data";
import { siteImages } from "@/lib/images";
import { formatDate, cn } from "@/lib/utils";
import { BrandLogo } from "@/components/layout/brand-logo";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/constants";

const homeFaqs = [
  {
    question: "What is AMESA Limpopo?",
    answer:
      "AMESA Limpopo is the Limpopo provincial chapter of the Association for Mathematics Education of South Africa. We support mathematics teachers and learners through olympiads, workshops, conferences, circulars, and professional development.",
  },
  {
    question: "How can schools join the Limpopo mathematics olympiad?",
    answer:
      "Schools can download the latest olympiad circular from the Downloads or Olympiads page, then submit the online registration form. AMESA Limpopo confirms dates, papers, and logistics with participating schools.",
  },
  {
    question: "Where can teachers find AMESA resources and circulars?",
    answer:
      "Educational resources, circulars, and previous question papers are published on the Resources and Downloads pages of the AMESA Limpopo website.",
  },
];

export const metadata: Metadata = {
  ...createPageMetadata({
    title: siteConfig.name,
    description: siteConfig.description,
    path: "/",
    imageAlt: "AMESA Limpopo mathematics education programmes in Limpopo",
    keywords: [
      "AMESA Limpopo",
      "mathematics education Limpopo",
      "maths olympiad Limpopo",
      "mathematics teacher workshops Limpopo",
      "Polokwane mathematics",
      "AMESA South Africa Limpopo",
    ],
  }),
  title: {
    absolute: `${siteConfig.name} | Mathematics Education in Limpopo`,
  },
};

export default async function HomePage() {
  const [home, news, events, circulars, gallery] = await Promise.all([
    getHomepageContent(),
    getLatestNews(3),
    getUpcomingEvents(3),
    getDocuments("CIRCULAR"),
    getGalleryImages(),
  ]);

  const stats = [
    { label: "Maths educators", value: home.statsMembers ?? 850, icon: Users },
    { label: "Schools reached", value: home.statsSchools ?? 320, icon: GraduationCap },
    { label: "Olympiads & events", value: home.statsEvents ?? 48, icon: Trophy },
    { label: "Years of service", value: home.statsYears ?? 25, icon: Sigma },
  ];

  const mathPillars = [
    {
      icon: Calculator,
      title: "Problem-solving",
      text: "Olympiads, past papers, and classroom tasks that build reasoning and fluency.",
      href: "/olympiads",
    },
    {
      icon: Puzzle,
      title: "Teacher development",
      text: "Workshops, conferences, and resources for stronger mathematics pedagogy.",
      href: "/resources",
    },
    {
      icon: Award,
      title: "Learner excellence",
      text: "Provincial competitions and recognition for outstanding mathematical achievement.",
      href: "/events",
    },
  ];

  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden">
        <Image
          src={home.heroImageUrl || siteImages.heroBanner}
          alt="AMESA Limpopo educators at a provincial mathematics conference"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-amesa-hero opacity-85" />
        <div className="absolute inset-0 bg-gradient-to-t from-amesa-secondary/70 via-transparent to-amesa-secondary/30" />
        <MathHeroPattern />
        <Container className="relative flex min-h-[88vh] flex-col justify-center py-24">
          <FadeIn>
            <div className="mb-5">
              <BrandLogo variant="dark" size="md" />
            </div>
            <MathTagline className="mb-4" />
            <h1 className="font-heading max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              {home.heroHeading}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-blue-50 md:text-xl">
              {home.heroSubheading}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={home.heroCtaLink || "/olympiads"}
                className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
              >
                {home.heroCtaText || "Explore olympiads"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/membership"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-amesa-ink",
                )}
              >
                Join AMESA Limpopo
              </Link>
            </div>
          </FadeIn>
        </Container>
      </section>

      <Section mathGrid>
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.05}>
                <Card className="flex items-center gap-4 border-amesa-accent/10 bg-white/90 p-5 backdrop-blur-sm hover:shadow-md">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amesa-accent/10 text-amesa-accent">
                    <stat.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-2xl font-semibold tabular-nums text-amesa-ink">
                      {stat.value}+
                    </p>
                    <p className="text-sm text-amesa-muted">{stat.label}</p>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title="Mathematics at the centre of everything we do"
            description="From classroom practice to provincial olympiads, AMESA Limpopo helps teachers and learners grow in confidence with numbers, patterns, and proof."
            align="center"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {mathPillars.map((pillar, i) => (
              <FadeIn key={pillar.title} delay={i * 0.06}>
                <Link href={pillar.href} className="group block h-full">
                  <Card className="h-full border-amesa-accent/10 p-6 transition duration-300 hover:-translate-y-1 hover:border-amesa-accent/30 hover:shadow-md">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amesa-primary/10 text-amesa-primary transition group-hover:bg-amesa-primary group-hover:text-white">
                      <pillar.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-heading text-xl font-semibold text-amesa-ink group-hover:text-amesa-primary">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-amesa-muted">{pillar.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amesa-accent">
                      Learn more <ArrowRight className="h-4 w-4" />
                    </span>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <Section mathGrid>
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <FadeIn>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg shadow-slate-200/80">
                <Image
                  src={siteImages.heroConference}
                  alt="Learners writing during an AMESA Limpopo mathematics olympiad"
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
            <div className="space-y-10">
              <FadeIn>
                <SectionHeading
                  eyebrow="Our purpose"
                  title="Mission"
                  description={home.mission || undefined}
                />
              </FadeIn>
              <FadeIn delay={0.1}>
                <SectionHeading
                  eyebrow="Where we are going"
                  title="Vision"
                  description={home.vision || undefined}
                />
              </FadeIn>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mb-8 flex items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Stay informed"
              title="Latest mathematics news"
              description="Updates from across the province."
            />
            <Link
              href="/news"
              className="hidden text-sm font-semibold text-amesa-primary hover:underline sm:inline-flex"
            >
              View all news
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {news.map((item, i) => (
              <FadeIn key={item.id} delay={i * 0.06}>
                <Link href={`/news/${item.slug}`} className="group block h-full">
                  <Card className="overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-md">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-105"
                          sizes="(max-width:768px) 100vw, 33vw"
                        />
                      ) : null}
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-medium text-amesa-accent">
                        {item.publishedAt ? formatDate(item.publishedAt) : ""}
                      </p>
                      <h3 className="mt-2 font-heading text-lg font-semibold text-amesa-ink group-hover:text-amesa-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-amesa-muted">
                        {item.excerpt}
                      </p>
                    </div>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Mark your calendar"
            title="Upcoming events"
            description="Conferences, workshops, and training opportunities."
          />
          <div className="space-y-4">
            {events.map((event, i) => (
              <FadeIn key={event.id} delay={i * 0.05}>
                <Link href={`/events/${event.slug}`}>
                  <Card className="flex flex-col gap-4 p-5 transition duration-300 hover:border-amesa-primary/40 hover:shadow-md sm:flex-row sm:items-center">
                    <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-amesa-primary text-white">
                      <span className="text-xs uppercase">
                        {formatDate(event.date, { month: "short" })}
                      </span>
                      <span className="font-heading text-xl font-bold">
                        {new Date(event.date).getDate()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-lg font-semibold text-amesa-ink">
                        {event.title}
                      </h3>
                      <p className="mt-1 text-sm text-amesa-muted">
                        {event.time ? `${event.time} · ` : ""}
                        {event.venue}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-amesa-primary">
                      Details <ArrowRight className="h-4 w-4" />
                    </span>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/events" className={cn(buttonVariants({ variant: "outline" }))}>
              Browse all events
            </Link>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionHeading
                eyebrow="Documents"
                title="Latest circulars"
                description="Official notices and downloadable PDFs for members and schools."
              />
              <div className="space-y-3">
                {circulars.slice(0, 3).map((doc) => (
                  <Card key={doc.id} className="flex items-start gap-3 p-4">
                    <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-lg bg-amesa-accent/10 text-amesa-accent">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-heading font-semibold text-amesa-ink">{doc.title}</h3>
                      <p className="mt-1 text-sm text-amesa-muted">{doc.description}</p>
                    </div>
                  </Card>
                ))}
              </div>
              <Link
                href="/downloads"
                className={cn(buttonVariants({ variant: "primary" }), "mt-6")}
              >
                View downloads
              </Link>
            </div>
            <FadeIn>
              <Card className="relative h-full overflow-hidden p-0 text-white">
                <Image
                  src={siteImages.gallery[0]}
                  alt="AMESA Limpopo olympiad hall"
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 40vw"
                />
            <div className="absolute inset-0 bg-amesa-hero opacity-90" />
            <MathHeroPattern className="opacity-60" />
            <div className="relative flex h-full flex-col justify-end p-8">
                  <Shapes className="mb-4 h-8 w-8 text-white/90" />
                  <h3 className="font-heading text-2xl font-bold">Educational resources</h3>
                  <p className="mt-3 text-blue-50">
                    Access workshop materials, olympiad papers, problem-solving tasks, and classroom
                    resources curated for Limpopo mathematics educators.
                  </p>
                  <Link
                    href="/resources"
                    className={cn(buttonVariants({ variant: "primary" }), "mt-6 w-fit")}
                  >
                    Explore resources
                  </Link>
                </div>
              </Card>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Moments"
            title="Gallery preview"
            description="Snapshots from conferences, olympiads, and workshops."
          />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {gallery.slice(0, 6).map((image, i) => (
              <FadeIn key={image.id} delay={i * 0.04}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm transition duration-300 hover:shadow-md">
                  <Image
                    src={image.imageUrl}
                    alt={image.title}
                    fill
                    className="object-cover transition duration-500 hover:scale-105"
                    sizes="(max-width:768px) 50vw, 33vw"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/gallery" className={cn(buttonVariants({ variant: "outline" }))}>
              Open gallery
            </Link>
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions about AMESA Limpopo"
            description="Quick answers for schools, teachers, and education partners."
          />
          <FaqJsonLd faqs={homeFaqs} />
          <div className="grid gap-4 md:grid-cols-3">
            {homeFaqs.map((faq) => (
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

      <Section>
        <Container>
          <Card className="relative overflow-hidden border-0 p-0 text-white shadow-lg">
            <Image
              src={siteImages.heroBanner}
              alt="AMESA Limpopo team"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-amesa-cta opacity-90" />
            <MathHeroPattern className="opacity-50" />
            <div className="relative p-8 md:p-12">
              <div className="max-w-2xl">
                <p className="font-mono text-sm uppercase tracking-[0.15em] text-red-100/90">
                  ∑ Join the mathematics community
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold md:text-4xl">
                  Partner with AMESA Limpopo
                </h2>
                <p className="mt-3 text-red-50">
                  Whether you are a teacher, school leader, or education partner — join us in
                  strengthening mathematics learning across the province.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className={cn(
                      buttonVariants({ variant: "secondary" }),
                      "bg-white text-amesa-secondary hover:bg-slate-100",
                    )}
                  >
                    Contact us
                  </Link>
                  <Link
                    href="/committee"
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "border-white/40 bg-transparent text-white hover:bg-white hover:text-amesa-ink",
                    )}
                  >
                    Meet the committee
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
