import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navGroups, siteConfig } from "@/lib/constants";
import { siteImages } from "@/lib/images";
import { getContactInfo } from "@/lib/data";
import { Container } from "@/components/ui/section";
import { MathHeroPattern } from "@/components/ui/math-pattern";
import { BrandLogo } from "@/components/layout/brand-logo";
import { SocialLinks } from "@/components/layout/social-links";
import { NewsletterForm } from "@/components/forms/newsletter-form";

export async function Footer() {
  const contact = await getContactInfo();
  const phone = contact.phone || siteConfig.phone;
  const email = contact.email || siteConfig.email;
  const address = contact.address || siteConfig.address;

  return (
    <footer className="relative overflow-hidden border-t border-amesa-border bg-amesa-secondary text-slate-300">
      <MathHeroPattern className="opacity-[0.07]" />
      <Container className="relative grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="mb-4">
            <BrandLogo variant="dark" size="md" />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            {siteConfig.description}
          </p>
          <SocialLinks contact={contact} className="mt-5" />
          <p className="mt-4 text-xs text-slate-500">
            National body:{" "}
            <a
              href={siteConfig.nationalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 underline-offset-2 hover:text-white hover:underline"
            >
              amesa.org.za
            </a>
          </p>
        </div>

        {navGroups.map((group) => (
          <div key={group.label}>
            <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {group.label}
            </h3>
            <ul className="space-y-2 text-sm">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amesa-primary" />
              <span>{address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-amesa-primary" />
              <a href={`tel:${phone}`} className="hover:text-white">
                {phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-amesa-primary" />
              <a href={`mailto:${email}`} className="hover:text-white">
                {email}
              </a>
            </li>
          </ul>
          <div className="mt-6">
            <p className="mb-2 text-sm font-medium text-white">Newsletter</p>
            <NewsletterForm />
          </div>
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-5 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <a
            href="https://pjozz.co.za"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-black/20 px-2.5 py-1.5 transition hover:border-white/20 hover:bg-black/30"
            aria-label="Developed by Pjozz Technologies — visit pjozz.co.za"
          >
            <span className="text-slate-400 transition group-hover:text-slate-300">
              Developed by
            </span>
            <Image
              src={siteImages.pjozzLogo}
              alt="Pjozz Technologies"
              width={96}
              height={40}
              className="h-8 w-auto object-contain"
            />
          </a>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-slate-300">
              Privacy
            </Link>
            <Link href="/admin/login" className="hover:text-slate-300">
              Admin
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
