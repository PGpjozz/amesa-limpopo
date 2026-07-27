import type { Metadata } from "next";
import { PageHero, Container, Section, SectionHeading } from "@/components/ui/section";
import { EmptyState } from "@/components/ui/empty-state";
import { DocumentDownloadList } from "@/components/downloads/document-download-list";
import { getDocuments } from "@/lib/data";
import { documentDownloadHref } from "@/lib/document-download";
import { absoluteUrl, createPageMetadata, itemListJsonLd, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Downloads",
  description:
    "Download AMESA Limpopo circulars, publications, presentations, previous olympiad question papers, and official PDFs for schools and members.",
  path: "/downloads",
});

export default async function DownloadsPage() {
  const documents = await getDocuments();
  const questionPapers = documents.filter((doc) => doc.category === "QUESTION_PAPER");
  const publications = documents.filter((doc) => doc.category === "PUBLICATION");
  const presentations = documents.filter((doc) => doc.category === "PRESENTATION");
  const otherDocuments = documents.filter(
    (doc) =>
      doc.category !== "QUESTION_PAPER" &&
      doc.category !== "PUBLICATION" &&
      doc.category !== "PRESENTATION",
  );

  return (
    <>
      {documents.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(
            itemListJsonLd({
              name: "AMESA Limpopo downloads",
              path: "/downloads",
              items: documents.map((doc) => {
                const href = documentDownloadHref(doc);
                return {
                  name: doc.title,
                  url: href
                    ? href.startsWith("http")
                      ? href
                      : absoluteUrl(href)
                    : absoluteUrl("/downloads"),
                };
              }),
            }),
          )}
        />
      ) : null}
      <PageHero
        eyebrow="Downloads"
        title="Circulars, papers & documents"
        description="Official PDFs for AMESA Limpopo members and schools — question papers, publications, presentations, and more."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Downloads", path: "/downloads" },
        ]}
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
              title="Publications"
              description="Articles, journals, and official AMESA Limpopo publications."
            />
            {publications.length === 0 ? (
              <EmptyState
                title="No publications yet"
                description="Publications will appear here once uploaded by AMESA Limpopo."
                actionHref="/contact"
                actionLabel="Ask about a publication"
              />
            ) : (
              <DocumentDownloadList documents={publications} showCategory={false} />
            )}
          </div>

          <div>
            <SectionHeading
              title="Presentations"
              description="Slides and talk materials from conferences, workshops, and training sessions."
            />
            {presentations.length === 0 ? (
              <EmptyState
                title="No presentations yet"
                description="Presentation files will appear here once uploaded by AMESA Limpopo."
                actionHref="/contact"
                actionLabel="Ask about a presentation"
              />
            ) : (
              <DocumentDownloadList documents={presentations} showCategory={false} />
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
