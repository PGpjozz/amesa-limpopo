import type { BankAccount } from "@prisma/client";
import { Card } from "@/components/ui/section";

export function BankingDetailsList({
  accounts,
  title = "Banking Details",
}: {
  accounts: BankAccount[];
  title?: string;
}) {
  if (accounts.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="font-heading text-lg font-semibold text-amesa-ink">{title}</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {accounts.map((account) => (
          <Card key={account.id} className="p-5">
            {account.description ? (
              <p className="mb-2 text-sm font-medium text-amesa-primary">{account.description}</p>
            ) : null}
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-amesa-muted">Bank</dt>
                <dd className="font-medium text-amesa-ink">{account.bankName}</dd>
              </div>
              {account.accountName ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-amesa-muted">Account Name</dt>
                  <dd className="font-medium text-amesa-ink">{account.accountName}</dd>
                </div>
              ) : null}
              <div className="flex justify-between gap-4">
                <dt className="text-amesa-muted">Account Number</dt>
                <dd className="font-medium text-amesa-ink">{account.accountNumber}</dd>
              </div>
              {account.branchCode ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-amesa-muted">Branch Code</dt>
                  <dd className="font-medium text-amesa-ink">{account.branchCode}</dd>
                </div>
              ) : null}
              {account.accountType ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-amesa-muted">Account Type</dt>
                  <dd className="font-medium text-amesa-ink">{account.accountType}</dd>
                </div>
              ) : null}
              {account.reference ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-amesa-muted">Reference</dt>
                  <dd className="font-medium text-amesa-ink">{account.reference}</dd>
                </div>
              ) : null}
            </dl>
          </Card>
        ))}
      </div>
    </div>
  );
}
