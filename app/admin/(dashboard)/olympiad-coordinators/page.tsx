import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { FileUploadField } from "@/components/admin/file-upload-field";
import {
  createOlympiadDistrictCoordinator,
  updateOlympiadDistrictCoordinator,
  deleteOlympiadDistrictCoordinator,
} from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { getOlympiadDistrictCoordinators } from "@/lib/data";
import { AdminPageHeader, DemoModeBanner } from "@/components/admin/page-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Olympiad district coordinators" };

export default async function AdminOlympiadCoordinatorsPage() {
  const coordinators = process.env.DATABASE_URL
    ? await prisma.olympiadDistrictCoordinator.findMany({ orderBy: { order: "asc" } })
    : await getOlympiadDistrictCoordinators();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Olympiad district coordinators"
        description="Manage district coordinator contacts shown on the public Olympiads page."
      />
      <DemoModeBanner />

      <Card className="p-6">
        <h2 className="mb-4 font-heading text-lg font-semibold">Add coordinator</h2>
        <form action={createOlympiadDistrictCoordinator} className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" required placeholder="e.g. Makofane TE" />
          </div>
          <div>
            <Label htmlFor="district">District</Label>
            <Input id="district" name="district" required placeholder="e.g. Sekhukhune East District" />
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" placeholder="+27 76 815 3608" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="name@edu.limpopo.gov.za" />
          </div>
          <FileUploadField
            name="photoUrl"
            label="Photo"
            accept="image/*"
            folder="olympiad-coordinators"
          />
          <div>
            <Label htmlFor="order">Display order</Label>
            <Input id="order" name="order" type="number" defaultValue={0} />
          </div>
          <label className="flex items-center gap-2 text-sm md:col-span-2">
            <input type="checkbox" name="published" className="h-4 w-4" defaultChecked />
            Published on Olympiads page
          </label>
          <Button type="submit" className="md:w-fit">
            Add coordinator
          </Button>
        </form>
      </Card>

      <div className="space-y-4">
        {coordinators.length === 0 ? (
          <Card className="p-8 text-center text-sm text-amesa-muted">
            No district coordinators yet. Add the first contact above.
          </Card>
        ) : (
          coordinators.map((coordinator) => (
            <Card key={coordinator.id} className="p-5">
              <form
                action={updateOlympiadDistrictCoordinator.bind(null, coordinator.id)}
                className="grid gap-4 md:grid-cols-2"
              >
                <div>
                  <Label htmlFor={`name-${coordinator.id}`}>Name</Label>
                  <Input
                    id={`name-${coordinator.id}`}
                    name="name"
                    required
                    defaultValue={coordinator.name}
                  />
                </div>
                <div>
                  <Label htmlFor={`district-${coordinator.id}`}>District</Label>
                  <Input
                    id={`district-${coordinator.id}`}
                    name="district"
                    required
                    defaultValue={coordinator.district}
                  />
                </div>
                <div>
                  <Label htmlFor={`phone-${coordinator.id}`}>Phone</Label>
                  <Input
                    id={`phone-${coordinator.id}`}
                    name="phone"
                    defaultValue={coordinator.phone ?? ""}
                  />
                </div>
                <div>
                  <Label htmlFor={`email-${coordinator.id}`}>Email</Label>
                  <Input
                    id={`email-${coordinator.id}`}
                    name="email"
                    type="email"
                    defaultValue={coordinator.email ?? ""}
                  />
                </div>
                <FileUploadField
                  name="photoUrl"
                  label="Photo"
                  accept="image/*"
                  folder="olympiad-coordinators"
                  defaultValue={coordinator.photoUrl ?? ""}
                />
                <div>
                  <Label htmlFor={`order-${coordinator.id}`}>Display order</Label>
                  <Input
                    id={`order-${coordinator.id}`}
                    name="order"
                    type="number"
                    defaultValue={coordinator.order}
                  />
                </div>
                <label className="flex items-center gap-2 text-sm md:col-span-2">
                  <input
                    type="checkbox"
                    name="published"
                    className="h-4 w-4"
                    defaultChecked={coordinator.published}
                  />
                  Published on Olympiads page
                </label>
                <div className="flex flex-wrap gap-2 md:col-span-2">
                  <Button type="submit" size="sm">
                    Save changes
                  </Button>
                  {process.env.DATABASE_URL ? (
                    <button
                      formAction={deleteOlympiadDistrictCoordinator.bind(null, coordinator.id)}
                      type="submit"
                      className={cn(buttonVariants({ variant: "danger", size: "sm" }))}
                    >
                      Delete
                    </button>
                  ) : null}
                </div>
              </form>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
