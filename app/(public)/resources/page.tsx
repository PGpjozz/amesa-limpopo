import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { FileText, Lightbulb, Presentation, Puzzle } from "lucide-react";
import { PageHero, Container, Section, Card, SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/fade-in";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { buttonVariants } from "@/components/ui/button";
import { getDocuments } from "@/lib/data";
import { documentDownloadHref } from "@/lib/document-download";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "Resources",
  description:
    "Educational resources for mathematics teachers and learners from AMESA Limpopo, including workshop materials and classroom packs.",
  path: "/resources",
});

const categories = [
  {
    icon: Puzzle,
    title: "Problem-solving packs",
    text: "Classroom-ready tasks that build reasoning and mathematical talk.",
  },
  {
    icon: Presentation,
    title: "Workshop materials",
    text: "Slides and handouts from recent professional development sessions.",
  },
  {
    icon: Lightbulb,
    title: "Pedagogy guides",
    text: "Practical approaches for assessment, differentiation, and engagement.",
  },
];

export default async function ResourcesPage() {
  const resources = await getDocuments("RESOURCE");

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ]}
      />
      <PageHero
        eyebrow="Resources"
        title="Tools for better mathematics teaching"
        description="Curated materials to support classrooms, training days, and learner enrichment."
      />

      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {categories.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05}>
                <Card className="h-full p-6">
                  <item.icon className="mb-3 h-6 w-6 text-amesa-primary" />
                  <h2 className="text-lg font-semibold">{item.title}</h2>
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
            title="Featured downloads"
            description="Resource documents available now. More are added through the admin dashboard."
          />
          <div className="space-y-3">
            {resources.length > 0 ? (
              resources.map((doc) => (
                <Card key={doc.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amesa-primary/10 text-amesa-primary">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-amesa-ink">{doc.title}</h3>
                      <p className="text-sm text-amesa-muted">{doc.description}</p>
                    </div>
                  </div>
                  {documentDownloadHref(doc) ? (
                    <a
                      href={documentDownloadHref(doc)!}
                      className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Download
                    </a>
                  ) : (
                    <span className="text-sm text-amesa-muted">Unavailable</span>
                  )}
                </Card>
              ))
            ) : (
              <Card className="p-8 text-center text-amesa-muted">
                Resource documents will appear here once uploaded by administrators.
              </Card>
            )}
          </div>
          <Link href="/downloads" className={cn(buttonVariants(), "mt-8")}>
            Browse all downloads
          </Link>
        </Container>
      </Section>
    </>
  );
}
