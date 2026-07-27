import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/input";
import {
  createBankAccount,
  updateBankAccount,
  deleteBankAccount,
} from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { getBankAccounts } from "@/lib/data";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Banking Details" };

export default async function AdminBankingPage() {
  const accounts = process.env.DATABASE_URL
    ? await prisma.bankAccount.findMany({ orderBy: [{ category: "asc" }, { order: "asc" }] })
    : await getBankAccounts();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Banking Details</h1>
        <p className="text-amesa-muted">
          Manage bank accounts displayed on the Olympiads and Membership pages.
        </p>
      </div>

      <Card className="p-6">
        <h2 className="mb-4 text-lg font-semibold">Add bank account</h2>
        <form action={createBankAccount} className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="bankName">Bank name</Label>
            <Input id="bankName" name="bankName" required placeholder="e.g. Standard Bank" />
          </div>
          <div>
            <Label htmlFor="accountNumber">Account number</Label>
            <Input id="accountNumber" name="accountNumber" required />
          </div>
          <div>
            <Label htmlFor="accountName">Account name</Label>
            <Input id="accountName" name="accountName" placeholder="e.g. AMESA" />
          </div>
          <div>
            <Label htmlFor="branchCode">Branch code</Label>
            <Input id="branchCode" name="branchCode" placeholder="e.g. 632 005" />
          </div>
          <div>
            <Label htmlFor="accountType">Account type</Label>
            <Input id="accountType" name="accountType" placeholder="e.g. Current" />
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Select id="category" name="category" defaultValue="OLYMPIAD">
              <option value="OLYMPIAD">Olympiads</option>
              <option value="MEMBERSHIP">Membership</option>
              <option value="CONFERENCE">Conferences & Seminars</option>
            </Select>
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="e.g. Main account for conferences and seminars"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="reference">Payment reference</Label>
            <Input id="reference" name="reference" placeholder="e.g. Your Name and Membership Number" />
          </div>
          <div>
            <Label htmlFor="order">Display order</Label>
            <Input id="order" name="order" type="number" defaultValue={0} />
          </div>
          <label className="flex items-center gap-2 text-sm md:col-span-2">
            <input type="checkbox" name="published" className="h-4 w-4" defaultChecked />
            Published on website
          </label>
          <Button type="submit" className="md:w-fit">
            Add account
          </Button>
        </form>
      </Card>

      <div className="space-y-4">
        {accounts.map((account) => (
          <Card key={account.id} className="p-5">
            <form
              action={updateBankAccount.bind(null, account.id)}
              className="grid gap-4 md:grid-cols-2"
            >
              <div>
                <Label htmlFor={`bankName-${account.id}`}>Bank name</Label>
                <Input
                  id={`bankName-${account.id}`}
                  name="bankName"
                  required
                  defaultValue={account.bankName}
                />
              </div>
              <div>
                <Label htmlFor={`accountNumber-${account.id}`}>Account number</Label>
                <Input
                  id={`accountNumber-${account.id}`}
                  name="accountNumber"
                  required
                  defaultValue={account.accountNumber}
                />
              </div>
              <div>
                <Label htmlFor={`accountName-${account.id}`}>Account name</Label>
                <Input
                  id={`accountName-${account.id}`}
                  name="accountName"
                  defaultValue={account.accountName ?? ""}
                />
              </div>
              <div>
                <Label htmlFor={`branchCode-${account.id}`}>Branch code</Label>
                <Input
                  id={`branchCode-${account.id}`}
                  name="branchCode"
                  defaultValue={account.branchCode ?? ""}
                />
              </div>
              <div>
                <Label htmlFor={`accountType-${account.id}`}>Account type</Label>
                <Input
                  id={`accountType-${account.id}`}
                  name="accountType"
                  defaultValue={account.accountType ?? ""}
                />
              </div>
              <div>
                <Label htmlFor={`category-${account.id}`}>Category</Label>
                <Select
                  id={`category-${account.id}`}
                  name="category"
                  defaultValue={account.category}
                >
                  <option value="OLYMPIAD">Olympiads</option>
                  <option value="MEMBERSHIP">Membership</option>
                  <option value="CONFERENCE">Conferences & Seminars</option>
                </Select>
              </div>
              <div className="md:col-span-2">
                <Label htmlFor={`description-${account.id}`}>Description</Label>
                <Textarea
                  id={`description-${account.id}`}
                  name="description"
                  defaultValue={account.description ?? ""}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor={`reference-${account.id}`}>Payment reference</Label>
                <Input
                  id={`reference-${account.id}`}
                  name="reference"
                  defaultValue={account.reference ?? ""}
                />
              </div>
              <div>
                <Label htmlFor={`order-${account.id}`}>Display order</Label>
                <Input
                  id={`order-${account.id}`}
                  name="order"
                  type="number"
                  defaultValue={account.order}
                />
              </div>
              <label className="flex items-center gap-2 text-sm md:col-span-2">
                <input
                  type="checkbox"
                  name="published"
                  className="h-4 w-4"
                  defaultChecked={account.published}
                />
                Published on website
              </label>
              <div className="flex flex-wrap gap-2 md:col-span-2">
                <Button type="submit" size="sm">
                  Save changes
                </Button>
                {process.env.DATABASE_URL ? (
                  <button
                    formAction={deleteBankAccount.bind(null, account.id)}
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
