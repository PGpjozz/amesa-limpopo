import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { createGalleryImage, deleteGalleryImage } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { getGalleryImages } from "@/lib/data";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Manage Gallery" };

export default async function AdminGalleryPage() {
  const images = process.env.DATABASE_URL
    ? await prisma.galleryImage.findMany({ orderBy: { order: "asc" } }).catch(() => getGalleryImages())
    : await getGalleryImages();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Gallery</h1>
        <p className="text-amesa-muted">Upload and organise photo gallery images.</p>
      </div>

      <Card className="p-6">
        <h2 className="mb-4 text-lg font-semibold">Add image</h2>
        <form action={createGalleryImage} className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" required />
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Select id="category" name="category" defaultValue="GENERAL">
              <option value="EVENTS">Events</option>
              <option value="OLYMPIADS">Olympiads</option>
              <option value="WORKSHOPS">Workshops</option>
              <option value="CONFERENCES">Conferences</option>
              <option value="GENERAL">General</option>
            </Select>
          </div>
          <FileUploadField name="imageUrl" label="Image" accept="image/*" folder="gallery" />
          <div>
            <Label htmlFor="order">Order</Label>
            <Input id="order" name="order" type="number" defaultValue={0} />
          </div>
          <label className="flex items-center gap-2 text-sm md:col-span-2">
            <input type="checkbox" name="published" className="h-4 w-4" defaultChecked />
            Published
          </label>
          <Button type="submit" className="md:col-span-2 md:w-fit">
            Add to gallery
          </Button>
        </form>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image) => (
          <Card key={image.id} className="overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.imageUrl} alt={image.title} className="aspect-[4/3] w-full object-cover" />
            <div className="flex items-center justify-between gap-2 p-3">
              <div>
                <p className="text-sm font-medium">{image.title}</p>
                <p className="text-xs text-amesa-muted">{image.category}</p>
              </div>
              {process.env.DATABASE_URL ? (
                <form action={deleteGalleryImage.bind(null, image.id)}>
                  <button
                    type="submit"
                    className={cn(buttonVariants({ variant: "danger", size: "sm" }))}
                  >
                    Delete
                  </button>
                </form>
              ) : null}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
