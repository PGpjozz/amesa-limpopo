import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { createDocument, deleteDocument } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { getDocuments } from "@/lib/data";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Manage Downloads" };

export default async function AdminDownloadsPage() {
  const documents = process.env.DATABASE_URL
    ? await prisma.document.findMany({ orderBy: { createdAt: "desc" } }).catch(() => getDocuments())
    : await getDocuments();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Downloads</h1>
        <p className="text-amesa-muted">Upload circulars, PDFs, and educational documents.</p>
      </div>

      <Card className="p-6">
        <h2 className="mb-4 text-lg font-semibold">Upload document</h2>
        <form action={createDocument} className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" required />
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Select id="category" name="category" defaultValue="CIRCULAR">
              <option value="CIRCULAR">Circular</option>
              <option value="RESOURCE">Resource</option>
              <option value="OLYMPIAD">Olympiad</option>
              <option value="CONFERENCE">Conference</option>
              <option value="WORKSHOP">Workshop</option>
              <option value="OTHER">Other</option>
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

      <div className="space-y-3">
        {documents.map((doc) => (
          <Card
            key={doc.id}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-semibold">{doc.title}</p>
              <p className="text-xs text-amesa-muted">
                {doc.category} · {formatDate(doc.createdAt)}
              </p>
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
        ))}
      </div>
    </div>
  );
}
