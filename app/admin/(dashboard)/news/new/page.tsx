import type { Metadata } from "next";
import Link from "next/link";
import { createNews } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Card } from "@/components/ui/section";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "New article" };

export default function NewNewsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">New article</h1>
        <Link href="/admin/news" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
          Back
        </Link>
      </div>
      <Card className="p-6">
        <form action={createNews} className="space-y-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" required />
          </div>
          <div>
            <Label htmlFor="excerpt">Excerpt</Label>
            <Input id="excerpt" name="excerpt" />
          </div>
          <div>
            <Label htmlFor="author">Author</Label>
            <Input id="author" name="author" defaultValue="AMESA Limpopo" />
          </div>
          <FileUploadField name="imageUrl" label="Cover image" accept="image/*" folder="news" />
          <div>
            <Label htmlFor="body">Body</Label>
            <Textarea id="body" name="body" required className="min-h-40" />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="published" className="h-4 w-4" />
            Publish immediately
          </label>
          <Button type="submit">Create article</Button>
        </form>
      </Card>
    </div>
  );
}
