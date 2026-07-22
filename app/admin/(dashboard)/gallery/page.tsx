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
import { AdminSearchBar } from "@/components/admin/search-bar";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete";
import {
  createGalleryImage,
  deleteGalleryImage,
  updateGalleryImage,
} from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { getGalleryImages } from "@/lib/data";

export const metadata: Metadata = { title: "Manage Gallery" };

type Props = { searchParams: Promise<{ q?: string; category?: string; edit?: string }> };

export default async function AdminGalleryPage({ searchParams }: Props) {
  const { q = "", category = "all", edit } = await searchParams;
  const all = process.env.DATABASE_URL
    ? await prisma.galleryImage.findMany({ orderBy: { order: "asc" } }).catch(() => getGalleryImages())
    : await getGalleryImages();

  const images = all.filter((image) => {
    const matchesQuery = !q || image.title.toLowerCase().includes(q.toLowerCase());
    const matchesCategory = category === "all" || image.category === category;
    return matchesQuery && matchesCategory;
  });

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
          ]}
        />
      </Suspense>

      {images.length === 0 ? (
        <EmptyState
          title="No gallery images found"
          description="Upload a photo to start building the public gallery."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => (
            <Card key={image.id} className="overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.imageUrl}
                alt={image.title}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="space-y-3 p-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium">{image.title}</p>
                    <AdminBadge tone={image.published ? "success" : "warning"}>
                      {image.published ? "Live" : "Hidden"}
                    </AdminBadge>
                  </div>
                  <p className="text-xs text-amesa-muted">{image.category}</p>
                </div>
                <div className="flex flex-wrap gap-2">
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
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
