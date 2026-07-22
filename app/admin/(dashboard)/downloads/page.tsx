import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { EmptyState } from "@/components/ui/empty-state";
import {
  AdminBadge,
  AdminPageHeader,
  DemoModeBanner,
} from "@/components/admin/page-header";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete";
import { createDocument, deleteDocument, updateDocument } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { getDocuments } from "@/lib/data";
import { documentCategoryLabels, documentCategoryOptions } from "@/lib/document-categories";
import { documentDownloadHref } from "@/lib/document-download";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Manage Downloads" };

type Props = { searchParams: Promise<{ edit?: string }> };

export default async function AdminDownloadsPage({ searchParams }: Props) {
  const { edit } = await searchParams;
  const documents = process.env.DATABASE_URL
    ? await prisma.document.findMany({ orderBy: { createdAt: "desc" } }).catch(() => getDocuments())
    : await getDocuments();

  const editing = edit ? documents.find((doc) => doc.id === edit) : null;
  const questionPapers = documents.filter((doc) => doc.category === "QUESTION_PAPER");
  const otherDocuments = documents.filter((doc) => doc.category !== "QUESTION_PAPER");

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Downloads"
        description="Upload circulars, previous question papers, and other PDFs for schools and members."
      />
      <DemoModeBanner />

      {editing ? (
        <Card className="p-6">
          <h2 className="mb-4 font-heading text-lg font-semibold">Edit: {editing.title}</h2>
          <form action={updateDocument.bind(null, editing.id)} className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="edit-title">Title</Label>
              <Input id="edit-title" name="title" required defaultValue={editing.title} />
            </div>
            <div>
              <Label htmlFor="edit-category">Category</Label>
              <Select id="edit-category" name="category" defaultValue={editing.category}>
                {documentCategoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                name="description"
                defaultValue={editing.description ?? ""}
              />
            </div>
            <div className="md:col-span-2">
              <FileUploadField
                name="fileUrl"
                label="Replace file (optional)"
                accept=".pdf,.doc,.docx,.xls,.xlsx,application/pdf"
                folder="documents"
                defaultValue={editing.fileUrl}
              />
            </div>
            <label className="flex items-center gap-2 text-sm md:col-span-2">
              <input
                type="checkbox"
                name="published"
                className="h-4 w-4"
                defaultChecked={editing.published}
              />
              Published
            </label>
            <div className="flex flex-wrap items-center gap-3 md:col-span-2">
              <Button type="submit">Save changes</Button>
              <a href="/admin/downloads" className="text-sm text-amesa-muted underline">
                Cancel
              </a>
            </div>
          </form>
        </Card>
      ) : null}

      <Card className="border-amesa-primary/20 bg-amesa-primary/5 p-6">
        <h2 className="mb-1 font-heading text-lg font-semibold">Upload previous question paper</h2>
        <p className="mb-4 text-sm text-amesa-muted">
          Published papers appear on the Olympiads page and under Downloads.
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
        <h2 className="mb-4 font-heading text-lg font-semibold">Upload other document</h2>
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
        <h2 className="font-heading text-xl font-semibold">
          Question papers ({questionPapers.length})
        </h2>
        {questionPapers.length === 0 ? (
          <EmptyState
            title="No question papers yet"
            description="Use the form above to publish previous olympiad papers."
          />
        ) : (
          questionPapers.map((doc) => <DocumentAdminRow key={doc.id} doc={doc} />)
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-semibold">
          Other documents ({otherDocuments.length})
        </h2>
        {otherDocuments.length === 0 ? (
          <EmptyState
            title="No other documents"
            description="Circulars, resources, and conference files will appear here."
          />
        ) : (
          otherDocuments.map((doc) => <DocumentAdminRow key={doc.id} doc={doc} />)
        )}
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
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold">{doc.title}</p>
          <AdminBadge tone={doc.published ? "success" : "warning"}>
            {doc.published ? "Published" : "Draft"}
          </AdminBadge>
        </div>
        <p className="text-xs text-amesa-muted">
          {documentCategoryLabels[doc.category]} · {formatDate(doc.createdAt)}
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
      <div className="flex flex-wrap gap-2">
        <a
          href={`/admin/downloads?edit=${doc.id}`}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          Edit
        </a>
        {process.env.DATABASE_URL ? (
          <ConfirmDeleteButton action={deleteDocument.bind(null, doc.id)} />
        ) : null}
      </div>
    </Card>
  );
}
