import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { FileUploadField } from "@/components/admin/file-upload-field";
import {
  createCommitteeMember,
  updateCommitteeMember,
  deleteCommitteeMember,
} from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { getCommitteeMembers } from "@/lib/data";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Manage Committee" };

export default async function AdminCommitteePage() {
  // Always list DB rows when configured — do not fall back to demo data after a successful save.
  const members = process.env.DATABASE_URL
    ? await prisma.committeeMember.findMany({ orderBy: { order: "asc" } })
    : await getCommitteeMembers();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Committee</h1>
        <p className="text-amesa-muted">Manage AMESA Limpopo committee member profiles.</p>
      </div>

      <Card className="p-6">
        <h2 className="mb-4 text-lg font-semibold">Add member</h2>
        <form action={createCommitteeMember} className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" required />
          </div>
          <div>
            <Label htmlFor="position">Position</Label>
            <Input id="position" name="position" required />
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" name="bio" />
          </div>
          <FileUploadField name="photoUrl" label="Photo" accept="image/*" folder="committee" />
          <div>
            <Label htmlFor="order">Display order</Label>
            <Input id="order" name="order" type="number" defaultValue={0} />
          </div>
          <label className="flex items-center gap-2 text-sm md:col-span-2">
            <input type="checkbox" name="published" className="h-4 w-4" defaultChecked />
            Published
          </label>
          <Button type="submit" className="md:w-fit">
            Add member
          </Button>
        </form>
      </Card>

      <div className="space-y-4">
        {members.map((member) => (
          <Card key={member.id} className="p-5">
            <form
              action={updateCommitteeMember.bind(null, member.id)}
              className="grid gap-4 md:grid-cols-2"
            >
              <div>
                <Label htmlFor={`name-${member.id}`}>Name</Label>
                <Input id={`name-${member.id}`} name="name" required defaultValue={member.name} />
              </div>
              <div>
                <Label htmlFor={`position-${member.id}`}>Position</Label>
                <Input
                  id={`position-${member.id}`}
                  name="position"
                  required
                  defaultValue={member.position}
                />
              </div>
              <div>
                <Label htmlFor={`phone-${member.id}`}>Phone</Label>
                <Input id={`phone-${member.id}`} name="phone" defaultValue={member.phone ?? ""} />
              </div>
              <div>
                <Label htmlFor={`email-${member.id}`}>Email</Label>
                <Input
                  id={`email-${member.id}`}
                  name="email"
                  type="email"
                  defaultValue={member.email ?? ""}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor={`bio-${member.id}`}>Bio</Label>
                <Textarea id={`bio-${member.id}`} name="bio" defaultValue={member.bio ?? ""} />
              </div>
              <FileUploadField
                name="photoUrl"
                label="Photo"
                accept="image/*"
                folder="committee"
                defaultValue={member.photoUrl ?? ""}
              />
              <div>
                <Label htmlFor={`order-${member.id}`}>Display order</Label>
                <Input
                  id={`order-${member.id}`}
                  name="order"
                  type="number"
                  defaultValue={member.order}
                />
              </div>
              <label className="flex items-center gap-2 text-sm md:col-span-2">
                <input
                  type="checkbox"
                  name="published"
                  className="h-4 w-4"
                  defaultChecked={member.published}
                />
                Published
              </label>
              <div className="flex flex-wrap gap-2 md:col-span-2">
                <Button type="submit" size="sm">
                  Save changes
                </Button>
                {process.env.DATABASE_URL ? (
                  <button
                    formAction={deleteCommitteeMember.bind(null, member.id)}
                    type="submit"
                    className={cn(buttonVariants({ variant: "danger", size: "sm" }))}
                  >
                    Delete
                  </button>
                ) : null}
              </div>
            </form>
          </Card>
        ))}
      </div>
    </div>
  );
}
