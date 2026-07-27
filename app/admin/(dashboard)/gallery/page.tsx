import type { Metadata } from "next";
import { Suspense } from "react";
import { Card } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { FileUploadField } from "@/components/admin/file-upload-field";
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
import {
  createGalleryImage,
  deleteGalleryImage,
  updateGalleryImage,
} from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { getGalleryImages } from "@/lib/data";
import { matchesQuery, parseSortDir, sortRows, parsePage, paginateArray } from "@/lib/admin-list";

export const metadata: Metadata = { title: "Manage Gallery" };

type Props = {
  searchParams: Promise<{ q?: string; category?: string; status?: string; edit?: string; sort?: string; dir?: string; page?: string }>;
};

export default async function AdminGalleryPage({ searchParams }: Props) {
  const { q = "", category = "all", status = "all", edit, sort, dir: dirParam, page: pageParam } = await searchParams;
  const dir = parseSortDir(dirParam);

  const all = process.env.DATABASE_URL
    ? await prisma.galleryImage.findMany({ orderBy: { order: "asc" } }).catch(() => getGalleryImages())
    : await getGalleryImages();

  const filtered = all.filter((image) => {
    const matchesCat = category === "all" || image.category === category;
    const matchesStatus =
      status === "all" ||
      (status === "published" && image.published) ||
      (status === "hidden" && !image.published);
    return matchesQuery(`${image.title} ${image.category}`, q) && matchesCat && matchesStatus;
  });

  const sorted = sortRows(
    filtered,
    sort,
    dir,
    {
      title: (i) => i.title,
      category: (i) => i.category,
      order: (i) => i.order,
      published: (i) => (i.published ? 1 : 0),
    },
    "order",
  );

  const paged = paginateArray(sorted, parsePage(pageParam));

  const editing = edit ? all.find((image) => image.id === edit) : null;

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Gallery"
        description="Upload, edit, and organise photo gallery images."
      />
      <DemoModeBanner />

      <Card className="p-6">
        <h2 className="mb-4 font-heading text-lg font-semibold">
          {editing ? `Edit: ${editing.title}` : "Add image"}
        </h2>
        <form
          action={editing ? updateGalleryImage.bind(null, editing.id) : createGalleryImage}
          className="grid gap-4 md:grid-cols-2"
        >
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" required defaultValue={editing?.title ?? ""} />
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Select id="category" name="category" defaultValue={editing?.category ?? "GENERAL"}>
              <option value="EVENTS">Events</option>
              <option value="OLYMPIADS">Olympiads</option>
              <option value="WORKSHOPS">Workshops</option>
              <option value="CONFERENCES">Conferences</option>
              <option value="GENERAL">General</option>
            </Select>
          </div>
          <FileUploadField
            name="imageUrl"
            label="Image"
            accept="image/*"
            folder="gallery"
            defaultValue={editing?.imageUrl ?? ""}
          />
          <div>
            <Label htmlFor="order">Order</Label>
            <Input id="order" name="order" type="number" defaultValue={editing?.order ?? 0} />
          </div>
          <label className="flex items-center gap-2 text-sm md:col-span-2">
            <input
              type="checkbox"
              name="published"
              className="h-4 w-4"
              defaultChecked={editing?.published ?? true}
            />
            Published
          </label>
          <div className="flex flex-wrap gap-2 md:col-span-2">
            <Button type="submit">{editing ? "Save changes" : "Add to gallery"}</Button>
            {editing ? (
              <a href="/admin/gallery" className="text-sm font-medium text-amesa-muted underline">
                Cancel edit
              </a>
            ) : null}
          </div>
        </form>
      </Card>

      <Suspense fallback={null}>
        <AdminSearchBar
          placeholder="Search gallery titles…"
          filters={[
            {
              name: "category",
              label: "All categories",
              options: [
                { value: "EVENTS", label: "Events" },
                { value: "OLYMPIADS", label: "Olympiads" },
                { value: "WORKSHOPS", label: "Workshops" },
                { value: "CONFERENCES", label: "Conferences" },
                { value: "GENERAL", label: "General" },
              ],
            },
            {
              name: "status",
              label: "All statuses",
              options: [
                { value: "published", label: "Published" },
                { value: "hidden", label: "Hidden" },
              ],
            },
          ]}
        />
      </Suspense>

      <AdminListSummary from={paged.from} to={paged.to} total={paged.total} />

      {paged.total === 0 ? (
        <EmptyState
          title="No gallery images found"
          description="Upload a photo to start building the public gallery."
        />
      ) : (
        <>
        <AdminTableWrap>
          <AdminTable>
            <AdminTableHead>
              <tr>
                <AdminTableHeadCell>Preview</AdminTableHeadCell>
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
                  <Suspense fallback="Order">
                    <SortLink field="order" label="Order" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>
                  <Suspense fallback="Status">
                    <SortLink field="published" label="Status" />
                  </Suspense>
                </AdminTableHeadCell>
                <AdminTableHeadCell>Actions</AdminTableHeadCell>
              </tr>
            </AdminTableHead>
            <AdminTableBody>
              {paged.items.map((image) => (
                <AdminTableRow key={image.id} highlight={!image.published}>
                  <AdminTableCell>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image.imageUrl}
                      alt={image.title}
                      className="h-12 w-16 rounded-lg object-cover"
                    />
                  </AdminTableCell>
                  <AdminTableCell className="font-medium">{image.title}</AdminTableCell>
                  <AdminTableCell>{image.category}</AdminTableCell>
                  <AdminTableCell>{image.order}</AdminTableCell>
                  <AdminTableCell>
                    <AdminBadge tone={image.published ? "success" : "warning"}>
                      {image.published ? "Live" : "Hidden"}
                    </AdminBadge>
                  </AdminTableCell>
                  <AdminTableCell>
                    <div className="flex gap-1">
                      <a
                        href={`/admin/gallery?edit=${image.id}`}
                        className="rounded-xl border border-amesa-border px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
                      >
                        Edit
                      </a>
                      {process.env.DATABASE_URL ? (
                        <ConfirmDeleteButton action={deleteGalleryImage.bind(null, image.id)} />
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
