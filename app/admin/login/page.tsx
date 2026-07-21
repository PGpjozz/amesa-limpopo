import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-gradient-to-br from-amesa-secondary via-amesa-accent to-amesa-bg px-4 py-16">
      <Suspense fallback={<div className="text-sm text-amesa-muted">Loading...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
