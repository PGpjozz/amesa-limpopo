import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminFlash } from "@/components/admin/flash";
import { requireAdmin } from "@/lib/session";
import { AdminSidebar } from "@/components/admin/sidebar";

export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar userEmail={session.user.email} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 p-4 md:p-8">
          <Suspense fallback={null}>
            <AdminFlash />
          </Suspense>
          {children}
        </div>
      </div>
    </div>
  );
}
