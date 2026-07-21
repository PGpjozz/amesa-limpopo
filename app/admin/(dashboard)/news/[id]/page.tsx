import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { updateNews } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Card } from "@/components/ui/section";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Edit article" };

export default async function EditNewsPage({ params }: Props) {
  const { id } = await params;
  if (!process.env.DATABASE_URL) notFound();

  const article = await prisma.news.findUnique({ where: { id } });
  if (!article) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Edit article</h1>
        <Link href="/admin/news" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
          Back
        </Link>
      </div>
      <Card className="p-6">
        <form action={updateNews.bind(null, article.id)} className="space-y-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" required defaultValue={article.title} />
          </div>
          <div>
            <Label htmlFor="excerpt">Excerpt</Label>
            <Input id="excerpt" name="excerpt" defaultValue={article.excerpt ?? ""} />
          </div>
          <div>
            <Label htmlFor="author">Author</Label>
            <Input id="author" name="author" defaultValue={article.author} />
          </div>
          <FileUploadField
            name="imageUrl"
            label="Cover image"
            accept="image/*"
            folder="news"
            defaultValue={article.imageUrl ?? ""}
          />
          <div>
            <Label htmlFor="body">Body</Label>
            <Textarea id="body" name="body" required className="min-h-40" defaultValue={article.body} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="published"
              className="h-4 w-4"
              defaultChecked={article.published}
            />
            Published
          </label>
          <Button type="submit">Save changes</Button>
        </form>
      </Card>
    </div>
  );
}
