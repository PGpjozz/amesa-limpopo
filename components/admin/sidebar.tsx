"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Calendar,
  ClipboardList,
  FileDown,
  FileText,
  Images,
  Landmark,
  LayoutDashboard,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Newspaper,
  Send,
  Settings,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { adminNavLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/layout/brand-logo";

const icons = {
  LayoutDashboard,
  Newspaper,
  Calendar,
  Images,
  FileDown,
  Users,
  ClipboardList,
  Landmark,
  FileText,
  Mail,
  MapPin,
  Send,
  Settings,
} as const;

export function AdminSidebar({ userEmail }: { userEmail?: string | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="flex h-full flex-col">
      <div className="border-b border-white/10 px-5 py-5">
        <BrandLogo variant="dark" size="sm" />
        <p className="mt-2 text-xs text-blue-200">Admin dashboard</p>
      </div>
      <ul className="flex-1 space-y-1 p-3">
        {adminNavLinks.map((link) => {
          const Icon = icons[link.icon as keyof typeof icons];
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                  active
                    ? "bg-white/15 text-white"
                    : "text-blue-100 hover:bg-white/10 hover:text-white",
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="border-t border-white/10 p-4">
        <p className="mb-3 truncate text-xs text-blue-200">{userEmail}</p>
        <Button
          variant="outline"
          size="sm"
          className="w-full border-white/20 bg-transparent text-white hover:bg-white hover:text-amesa-ink"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </Button>
      </div>
    </nav>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 bg-amesa-secondary lg:block">{nav}</aside>
      <div className="flex items-center justify-between border-b border-amesa-border bg-white px-4 py-3 lg:hidden">
        <p className="font-semibold text-amesa-ink">Admin</p>
        <button
          type="button"
          aria-label="Toggle menu"
          className="rounded-lg border border-amesa-border p-2"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-amesa-secondary lg:hidden">{nav}</div>
      ) : null}
    </>
  );
}
