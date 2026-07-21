import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { FileDown } from "lucide-react";
import { PageHero, Container, Section, Card, SectionHeading } from "@/components/ui/section";
import { EmptyState } from "@/components/ui/empty-state";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { buttonVariants } from "@/components/ui/button";
import { getDocuments } from "@/lib/data";
import { formatDate, cn } from "@/lib/utils";
import type { DocumentCategory } from "@prisma/client";

export const metadata: Metadata = createPageMetadata({
  title: "Downloads",
  description:
    "Download AMESA Limpopo circulars, olympiad documents, conference programmes, and official PDFs for schools and members.",
  path: "/downloads",
});

const categoryLabels: Record<DocumentCategory, string> = {
  CIRCULAR: "Circular",
  RESOURCE: "Resource",
  OLYMPIAD: "Olympiad",
  CONFERENCE: "Conference",
  WORKSHOP: "Workshop",
  OTHER: "Other",
};

function isDownloadable(url: string) {
  return Boolean(url) && url !== "#";
}

export default async function DownloadsPage() {
  const documents = await getDocuments();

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
        title="Circulars & documents"
        description="Official PDFs and documents for AMESA Limpopo members and schools."
      />
      <Section>
        <Container>
          <SectionHeading
            title="Available files"
            description="Files are managed by administrators and appear here when published."
          />
          {documents.length === 0 ? (
            <EmptyState
              title="No documents yet"
              description="Circulars and resources will appear here once published by AMESA Limpopo."
              actionHref="/contact"
              actionLabel="Ask about a document"
            />
          ) : (
            <div className="space-y-3">
              {documents.map((doc) => (
                <Card
                  key={doc.id}
                  className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amesa-primary/10 text-amesa-primary">
                      <FileDown className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <h2 className="font-semibold text-amesa-ink">{doc.title}</h2>
                        <span className="rounded-full bg-amesa-primary/10 px-2.5 py-0.5 text-xs font-medium text-amesa-primary">
                          {categoryLabels[doc.category]}
                        </span>
                      </div>
                      {doc.description ? (
                        <p className="text-sm text-amesa-muted">{doc.description}</p>
                      ) : null}
                      <p className="mt-1 text-xs text-slate-500">
                        {doc.fileName} · {formatDate(doc.createdAt)}
                      </p>
                    </div>
                  </div>
                  {isDownloadable(doc.fileUrl) ? (
                    <a
                      href={doc.fileUrl}
                      className={cn(buttonVariants({ size: "sm" }))}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Download
                    </a>
                  ) : (
                    <span className="text-sm text-amesa-muted">File unavailable</span>
                  )}
                </Card>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
