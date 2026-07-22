import type { Document } from "@prisma/client";
import { isCloudinaryUrl } from "@/lib/cloudinary-download";

/** Prefer app proxy for Cloudinary PDFs (account may block public PDF delivery). */
export function documentDownloadHref(doc: Pick<Document, "id" | "fileUrl">) {
  if (!doc.fileUrl || doc.fileUrl === "#") return null;
  if (isCloudinaryUrl(doc.fileUrl)) {
    return `/api/documents/${doc.id}`;
  }
  return doc.fileUrl;
}
