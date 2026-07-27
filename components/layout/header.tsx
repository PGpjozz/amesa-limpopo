"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navGroups, navLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { BrandLogo } from "@/components/layout/brand-logo";

const desktopLinks = navLinks.filter((l) => l.href !== "/");

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-amesa-border/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center"
          onClick={() => setOpen(false)}
          aria-label="AMESA Limpopo home"
        >
          <BrandLogo size="sm" />
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
          {desktopLinks.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-2 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-amesa-primary/10 text-amesa-primary"
                    : "text-amesa-muted hover:bg-slate-100 hover:text-amesa-ink",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/membership"
            className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}
          >
            Join us
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amesa-border xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className="max-h-[80vh] overflow-y-auto border-t border-amesa-border bg-white px-4 py-4 xl:hidden"
          aria-label="Mobile"
        >
          <div className="space-y-5">
            {navGroups.map((group) => (
              <div key={group.label}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-amesa-accent">
                  {group.label}
                </p>
                <ul className="space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "block rounded-lg px-3 py-2.5 text-sm font-medium",
                          pathname.startsWith(link.href)
                            ? "bg-amesa-primary/10 text-amesa-primary"
                            : "text-amesa-ink hover:bg-slate-50",
                        )}
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link
              href="/contact"
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-amesa-ink hover:bg-slate-50"
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
          </div>
        </nav>
      ) : null}
      <div className="h-1 bg-math-grid-strong" aria-hidden />
    </header>
  );
}
