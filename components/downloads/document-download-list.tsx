import type { Document } from "@prisma/client";
import { FileDown } from "lucide-react";
import { Card } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { documentCategoryLabels } from "@/lib/document-categories";
import { formatDate, cn } from "@/lib/utils";

function isDownloadable(url: string) {
  return Boolean(url) && url !== "#";
}

export function DocumentDownloadList({
  documents,
  showCategory = true,
}: {
  documents: Document[];
  showCategory?: boolean;
}) {
  return (
    <div className="space-y-3">
      {documents.map((doc) => (
        <Card
          key={doc.id}
          className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amesa-primary/10 text-amesa-primary">
              <FileDown className="h-5 w-5" />
            </span>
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
          {isDownloadable(doc.fileUrl) ? (
            <a
              href={doc.fileUrl}
              className={cn(buttonVariants({ size: "sm" }), "shrink-0")}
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
  );
}
