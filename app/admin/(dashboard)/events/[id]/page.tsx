import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { updateEvent } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Card } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Edit event" };

export default async function EditEventPage({ params }: Props) {
  const { id } = await params;
  if (!process.env.DATABASE_URL) notFound();
  const event = await prisma.event.findUnique({ where: { id } });
  if (!event) notFound();

  const dateValue = event.date.toISOString().slice(0, 10);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-3xl font-bold">Edit event</h1>
        <Link href="/admin/events" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
          Back
        </Link>
      </div>
      <Card className="p-6">
        <form action={updateEvent.bind(null, event.id)} className="space-y-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" required defaultValue={event.title} />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" required defaultValue={event.description} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="date">Date</Label>
              <Input id="date" name="date" type="date" required defaultValue={dateValue} />
            </div>
            <div>
              <Label htmlFor="time">Time</Label>
              <Input id="time" name="time" defaultValue={event.time ?? ""} />
            </div>
          </div>
          <div>
            <Label htmlFor="venue">Venue</Label>
            <Input id="venue" name="venue" defaultValue={event.venue ?? ""} />
          </div>
          <div>
            <Label htmlFor="registrationLink">Registration link</Label>
            <Input
              id="registrationLink"
              name="registrationLink"
              defaultValue={event.registrationLink ?? ""}
            />
          </div>
          <FileUploadField
            name="imageUrl"
            label="Event image"
            accept="image/*"
            folder="events"
            defaultValue={event.imageUrl ?? ""}
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="published"
              className="h-4 w-4"
              defaultChecked={event.published}
            />
            Published
          </label>
          <Button type="submit">Save changes</Button>
        </form>
      </Card>
    </div>
  );
}
