import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero, Container, Section, Card, SectionHeading } from "@/components/ui/section";
import { ContactForm } from "@/components/contact/contact-form";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { getContactInfo } from "@/lib/data";
import { contactPageJsonLd, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact AMESA Limpopo in Polokwane for olympiads, workshops, membership, partnerships, and mathematics education enquiries across Limpopo.",
  path: "/contact",
  keywords: [
    "contact AMESA Limpopo",
    "AMESA Limpopo email",
    "mathematics education Polokwane contact",
    "Limpopo maths olympiad contact",
  ],
});

export default async function ContactPage() {
  const info = await getContactInfo();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(contactPageJsonLd())}
      />
      <PageHero
        eyebrow="Contact"
        title="We would love to hear from you"
        description="Reach the provincial committee for programme support, partnerships, and general enquiries."
      />
      <Section>
        <Container className="grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading title="Send a message" />
            <Card className="p-6">
              <ContactForm />
            </Card>
          </div>
          <div className="space-y-6">
            <SectionHeading title="Contact details" />
            <Card className="space-y-4 p-6">
              {info.address ? (
                <p className="flex items-start gap-3 text-sm">
                  <MapPin className="mt-0.5 h-5 w-5 text-amesa-primary" />
                  <span>{info.address}</span>
                </p>
              ) : null}
              {info.phone ? (
                <p className="flex items-center gap-3 text-sm">
                  <Phone className="h-5 w-5 text-amesa-primary" />
                  <a href={`tel:${info.phone}`} className="hover:text-amesa-primary">
                    {info.phone}
                  </a>
                </p>
              ) : null}
              {info.email ? (
                <p className="flex items-center gap-3 text-sm">
                  <Mail className="h-5 w-5 text-amesa-primary" />
                  <a href={`mailto:${info.email}`} className="hover:text-amesa-primary">
                    {info.email}
                  </a>
                </p>
              ) : null}
            </Card>
            {info.mapEmbedUrl ? (
              <div className="overflow-hidden rounded-2xl border border-amesa-border">
                <iframe
                  title="AMESA Limpopo location map"
                  src={info.mapEmbedUrl}
                  className="h-72 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : null}
          </div>
        </Container>
      </Section>
    </>
  );
}
