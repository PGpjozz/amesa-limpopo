import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { PageHero, Container, Section, SectionHeading } from "@/components/ui/section";
import { EmptyState } from "@/components/ui/empty-state";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { DocumentDownloadList } from "@/components/downloads/document-download-list";
import { getDocuments } from "@/lib/data";

export const metadata: Metadata = createPageMetadata({
  title: "Downloads",
  description:
    "Download AMESA Limpopo circulars, previous olympiad question papers, conference programmes, and official PDFs for schools and members.",
  path: "/downloads",
});

export default async function DownloadsPage() {
  const documents = await getDocuments();
  const questionPapers = documents.filter((doc) => doc.category === "QUESTION_PAPER");
  const otherDocuments = documents.filter((doc) => doc.category !== "QUESTION_PAPER");

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Downloads", path: "/downloads" },
        ]}
      />
      <PageHero
        eyebrow="Downloads"
        title="Circulars, papers & documents"
        description="Official PDFs for AMESA Limpopo members and schools, including previous olympiad question papers."
      />
      <Section>
        <Container className="space-y-12">
          <div>
            <SectionHeading
              title="Previous question papers"
              description="Past olympiad papers for practice and classroom preparation."
            />
            {questionPapers.length === 0 ? (
              <EmptyState
                title="No question papers yet"
                description="Previous papers will appear here once published by AMESA Limpopo."
                actionHref="/olympiads"
                actionLabel="View olympiads"
              />
            ) : (
              <DocumentDownloadList documents={questionPapers} showCategory={false} />
            )}
          </div>

          <div>
            <SectionHeading
              title="Circulars & other files"
              description="Files are managed by administrators and appear here when published."
            />
            {otherDocuments.length === 0 ? (
              <EmptyState
                title="No documents yet"
                description="Circulars and resources will appear here once published by AMESA Limpopo."
                actionHref="/contact"
                actionLabel="Ask about a document"
              />
            ) : (
              <DocumentDownloadList documents={otherDocuments} />
            )}
          </div>
        </Container>
      </Section>
    </>
  );
}
