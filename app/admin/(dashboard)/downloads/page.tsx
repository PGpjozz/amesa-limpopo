import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { createDocument, deleteDocument } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { getDocuments } from "@/lib/data";
import { documentCategoryLabels, documentCategoryOptions } from "@/lib/document-categories";
import { documentDownloadHref } from "@/lib/document-download";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Manage Downloads" };

export default async function AdminDownloadsPage() {
  const documents = process.env.DATABASE_URL
    ? await prisma.document.findMany({ orderBy: { createdAt: "desc" } }).catch(() => getDocuments())
    : await getDocuments();

  const questionPapers = documents.filter((doc) => doc.category === "QUESTION_PAPER");
  const otherDocuments = documents.filter((doc) => doc.category !== "QUESTION_PAPER");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Downloads</h1>
        <p className="text-amesa-muted">
          Upload circulars, previous question papers, and other PDFs for schools and members.
        </p>
      </div>

      <Card className="border-amesa-primary/20 bg-amesa-primary/5 p-6">
        <h2 className="mb-1 text-lg font-semibold">Upload previous question paper</h2>
        <p className="mb-4 text-sm text-amesa-muted">
          Published papers appear on the Olympiads page and under Downloads for anyone to download.
        </p>
        <form action={createDocument} className="grid gap-4 md:grid-cols-2">
          <input type="hidden" name="category" value="QUESTION_PAPER" />
          <div className="md:col-span-2">
            <Label htmlFor="qp-title">Title</Label>
            <Input
              id="qp-title"
              name="title"
              required
              placeholder="e.g. Junior Olympiad Question Paper 2025"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="qp-description">Description</Label>
            <Textarea
              id="qp-description"
              name="description"
              placeholder="Round, grade band, and year"
            />
          </div>
          <div className="md:col-span-2">
            <FileUploadField
              name="fileUrl"
              label="Question paper file (PDF)"
              accept=".pdf,application/pdf"
              folder="question-papers"
            />
            <p className="mt-2 text-xs text-amesa-muted">
              Upload a PDF, or paste a public URL / site path (for example{" "}
              <code>/documents/your-paper.pdf</code>). PDFs are stored on Cloudinary as
              downloadable files.
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm md:col-span-2">
            <input type="checkbox" name="published" className="h-4 w-4" defaultChecked />
            Published (visible to the public)
          </label>
          <Button type="submit" className="md:w-fit">
            Publish question paper
          </Button>
        </form>
      </Card>

      <Card className="p-6">
        <h2 className="mb-4 text-lg font-semibold">Upload other document</h2>
        <form action={createDocument} className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" required />
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Select id="category" name="category" defaultValue="CIRCULAR">
              {documentCategoryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" />
          </div>
          <div className="md:col-span-2">
            <FileUploadField
              name="fileUrl"
              label="File (PDF, Word, Excel)"
              accept=".pdf,.doc,.docx,.xls,.xlsx,application/pdf"
              folder="documents"
            />
          </div>
          <label className="flex items-center gap-2 text-sm md:col-span-2">
            <input type="checkbox" name="published" className="h-4 w-4" defaultChecked />
            Published
          </label>
          <Button type="submit" className="md:w-fit">
            Save document
          </Button>
        </form>
      </Card>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Question papers ({questionPapers.length})</h2>
        {questionPapers.length === 0 ? (
          <Card className="p-4 text-sm text-amesa-muted">
            No question papers uploaded yet. Use the form above to add previous papers.
          </Card>
        ) : (
          questionPapers.map((doc) => (
            <DocumentAdminRow key={doc.id} doc={doc} />
          ))
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Other documents ({otherDocuments.length})</h2>
        {otherDocuments.map((doc) => (
          <DocumentAdminRow key={doc.id} doc={doc} />
        ))}
      </section>
    </div>
  );
}

function DocumentAdminRow({
  doc,
}: {
  doc: {
    id: string;
    title: string;
    category: keyof typeof documentCategoryLabels;
    createdAt: Date;
    fileUrl: string;
    published: boolean;
  };
}) {
  return (
    <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold">{doc.title}</p>
        <p className="text-xs text-amesa-muted">
          {documentCategoryLabels[doc.category]} · {formatDate(doc.createdAt)}
          {doc.published ? "" : " · Draft"}
        </p>
        {documentDownloadHref(doc) ? (
          <a
            href={documentDownloadHref(doc)!}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block text-xs font-medium text-amesa-accent hover:underline"
          >
            Preview file
          </a>
        ) : null}
      </div>
      {process.env.DATABASE_URL ? (
        <form action={deleteDocument.bind(null, doc.id)}>
          <button
            type="submit"
            className={cn(buttonVariants({ variant: "danger", size: "sm" }))}
          >
            Delete
          </button>
        </form>
      ) : null}
    </Card>
  );
}
