import type { Metadata } from "next";
import { Suspense } from "react";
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
import {
  AdminListSummary,
  AdminTable,
  AdminTableBody,
  AdminTableCell,
  AdminTableHead,
  AdminTableHeadCell,
  AdminTableRow,
  AdminTableWrap,
} from "@/components/admin/admin-table";
import { AdminSearchBar } from "@/components/admin/search-bar";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { SortLink } from "@/components/admin/sort-link";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete";
import { createDocument, deleteDocument, updateDocument } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { getDocuments } from "@/lib/data";
import { documentCategoryLabels, documentCategoryOptions } from "@/lib/document-categories";
import { documentDownloadHref } from "@/lib/document-download";
import { matchesQuery, parseSortDir, sortRows, parsePage, paginateArray } from "@/lib/admin-list";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Manage Downloads" };

type Props = {
  searchParams: Promise<{ edit?: string; q?: string; category?: string; status?: string; sort?: string; dir?: string; page?: string }>;
};

export default async function AdminDownloadsPage({ searchParams }: Props) {
  const { edit, q = "", category = "all", status = "all", sort, dir: dirParam, page: pageParam } = await searchParams;
  const dir = parseSortDir(dirParam);

  const documents = process.env.DATABASE_URL
    ? await prisma.document.findMany({ orderBy: { createdAt: "desc" } }).catch(() => getDocuments())
    : await getDocuments();

  const editing = edit ? documents.find((doc) => doc.id === edit) : null;

  const filtered = documents.filter((doc) => {
    const matchesCat = category === "all" || doc.category === category;
    const matchesStatus =
      status === "all" ||
      (status === "published" && doc.published) ||
      (status === "draft" && !doc.published);
    return (
      matchesQuery(`${doc.title} ${doc.description || ""} ${documentCategoryLabels[doc.category]}`, q) &&
      matchesCat &&
      matchesStatus
    );
  });

  const sorted = sortRows(
    filtered,
    sort,
    dir,
    {
      title: (d) => d.title,
      category: (d) => documentCategoryLabels[d.category],
      createdAt: (d) => d.createdAt,
      published: (d) => (d.published ? 1 : 0),
    },
    "createdAt",
  );

  const paged = paginateArray(sorted, parsePage(pageParam));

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

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-amesa-primary/20 bg-amesa-primary/5 p-6">
          <h2 className="mb-1 font-heading text-lg font-semibold">Upload publication</h2>
          <p className="mb-4 text-sm text-amesa-muted">
            Articles, journals, and official publications appear under Downloads.
          </p>
          <form action={createDocument} className="grid gap-4">
            <input type="hidden" name="category" value="PUBLICATION" />
            <div>
              <Label htmlFor="pub-title">Title</Label>
              <Input
                id="pub-title"
                name="title"
                required
                placeholder="e.g. AMESA Limpopo Annual Report 2025"
              />
            </div>
            <div>
              <Label htmlFor="pub-description">Description</Label>
              <Textarea
                id="pub-description"
                name="description"
                placeholder="Brief summary or edition details"
              />
            </div>
            <FileUploadField
              name="fileUrl"
              label="Publication file (PDF)"
              accept=".pdf,application/pdf"
              folder="publications"
            />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="published" className="h-4 w-4" defaultChecked />
              Published (visible to the public)
            </label>
            <Button type="submit" className="md:w-fit">
              Publish publication
            </Button>
          </form>
        </Card>

        <Card className="border-amesa-primary/20 bg-amesa-primary/5 p-6">
          <h2 className="mb-1 font-heading text-lg font-semibold">Upload presentation</h2>
          <p className="mb-4 text-sm text-amesa-muted">
            Slides and talk materials appear under Downloads.
          </p>
          <form action={createDocument} className="grid gap-4">
            <input type="hidden" name="category" value="PRESENTATION" />
            <div>
              <Label htmlFor="pres-title">Title</Label>
              <Input
                id="pres-title"
                name="title"
                required
                placeholder="e.g. Problem Solving Workshop Slides 2026"
              />
            </div>
            <div>
              <Label htmlFor="pres-description">Description</Label>
              <Textarea
                id="pres-description"
                name="description"
                placeholder="Event, speaker, or session details"
              />
            </div>
            <FileUploadField
              name="fileUrl"
              label="Presentation file (PDF or PowerPoint)"
              accept=".pdf,.ppt,.pptx,application/pdf"
              folder="presentations"
            />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="published" className="h-4 w-4" defaultChecked />
              Published (visible to the public)
            </label>
            <Button type="submit" className="md:w-fit">
              Publish presentation
            </Button>
          </form>
        </Card>
      </div>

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

      <Suspense fallback={null}>
        <AdminSearchBar
          placeholder="Search documents by title or description…"
          filters={[
            {
              name: "category",
              label: "All categories",
              options: documentCategoryOptions.map((o) => ({ value: o.value, label: o.label })),
            },
            {
              name: "status",
              label: "All statuses",
              options: [
                { value: "published", label: "Published" },
                { value: "draft", label: "Drafts" },
              ],
            },
          ]}
        />
      </Suspense>

      <AdminListSummary from={paged.from} to={paged.to} total={paged.total} />

      {paged.total === 0 ? (
        <EmptyState
          title="No documents found"
          description="Try another search or filter, or upload a new file above."
        />
      ) : (
        <>
        <AdminTableWrap>
          <AdminTable>
            <AdminTableHead>
              <tr>
                <AdminTableHeadCell>
                  <Suspense fallback="Title">
                    <SortLink field="title" label="Title" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Category">
                    <SortLink field="category" label="Category" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Status">
                    <SortLink field="published" label="Status" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Uploaded">
                    <SortLink field="createdAt" label="Uploaded" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>Actions</AdminTableHeadCell>
              </tr>
            </AdminTableHead>
            <AdminTableBody>
              {paged.items.map((doc) => (
                <AdminTableRow key={doc.id} highlight={!doc.published}>
                  <AdminTableCell className="max-w-xs font-medium">{doc.title}</AdminTableCell>
                  <AdminTableCell>{documentCategoryLabels[doc.category]}</AdminTableCell>
                  <AdminTableCell>
                    <AdminBadge tone={doc.published ? "success" : "warning"}>
                      {doc.published ? "Published" : "Draft"}
                    </AdminBadge>
                  </AdminTableCell>
                  <AdminTableCell className="whitespace-nowrap text-amesa-muted">
                    {formatDate(doc.createdAt)}
                  </AdminTableCell>
                  <AdminTableCell>
                    <div className="flex flex-wrap gap-1">
                      {documentDownloadHref(doc) ? (
                        <a
                          href={documentDownloadHref(doc)!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
                        >
                          Preview
                        </a>
                      ) : null}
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
                  </AdminTableCell>
                </AdminTableRow>
              ))}
            </AdminTableBody>
          </AdminTable>
        </AdminTableWrap>
        <Suspense fallback={null}>
          <AdminPagination page={paged.page} totalPages={paged.totalPages} total={paged.total} />
        </Suspense>
        </>
      )}
    </div>
  );
}
