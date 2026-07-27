import type { Document } from "@prisma/client";
import { Card } from "@/components/ui/section";
import { MathIconBadge } from "@/components/ui/math-icon-badge";
import { buttonVariants } from "@/components/ui/button";
import { documentCategoryLabels } from "@/lib/document-categories";
import { getDocumentCategoryIcon } from "@/lib/document-icons";
import { documentDownloadHref } from "@/lib/document-download";
import { formatDate, cn } from "@/lib/utils";

export function DocumentDownloadList({
  documents,
  showCategory = true,
}: {
  documents: Document[];
  showCategory?: boolean;
}) {
  return (
    <div className="space-y-3">
      {documents.map((doc) => {
        const Icon = getDocumentCategoryIcon(doc.category);
        return (
        <Card
          key={doc.id}
          className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <MathIconBadge icon={Icon} />
            <div>
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <h2 className="font-semibold text-amesa-ink">{doc.title}</h2>
                {showCategory ? (
                  <span className="rounded-full bg-amesa-primary/10 px-2.5 py-0.5 text-xs font-medium text-amesa-primary">
                    {documentCategoryLabels[doc.category]}
                  </span>
                ) : null}
              </div>
              {doc.description ? (
                <p className="text-sm text-amesa-muted">{doc.description}</p>
              ) : null}
              <p className="mt-1 text-xs text-slate-500">
                {doc.fileName} · {formatDate(doc.createdAt)}
              </p>
            </div>
          </div>
          {documentDownloadHref(doc) ? (
            <a
              href={documentDownloadHref(doc)!}
              className={cn(buttonVariants({ size: "sm" }), "shrink-0")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download
            </a>
          ) : (
            <span className="text-sm text-amesa-muted">File unavailable</span>
          )}
        </Card>
        );
      })}
    </div>
  );
}
