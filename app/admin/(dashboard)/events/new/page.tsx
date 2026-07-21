import type { Metadata } from "next";
import Link from "next/link";
import { createEvent } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Card } from "@/components/ui/section";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "New event" };

export default function NewEventPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">New event</h1>
        <Link href="/admin/events" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
          Back
        </Link>
      </div>
      <Card className="p-6">
        <form action={createEvent} className="space-y-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" required />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" required />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="date">Date</Label>
              <Input id="date" name="date" type="date" required />
            </div>
            <div>
              <Label htmlFor="time">Time</Label>
              <Input id="time" name="time" placeholder="09:00 – 13:00" />
            </div>
          </div>
          <div>
            <Label htmlFor="venue">Venue</Label>
            <Input id="venue" name="venue" />
          </div>
          <div>
            <Label htmlFor="registrationLink">Registration link</Label>
            <Input id="registrationLink" name="registrationLink" />
          </div>
          <FileUploadField name="imageUrl" label="Event image" accept="image/*" folder="events" />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="published" className="h-4 w-4" defaultChecked />
            Publish
          </label>
          <Button type="submit">Create event</Button>
        </form>
      </Card>
    </div>
  );
}
