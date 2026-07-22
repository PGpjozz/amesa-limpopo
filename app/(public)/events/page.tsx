import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { PageHero, Container, Section, Card, SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/fade-in";
import { EmptyState } from "@/components/ui/empty-state";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { getAllEvents } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { MapPin, Clock } from "lucide-react";
import { itemListJsonLd, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Events",
  description:
    "Upcoming AMESA Limpopo mathematics conferences, teacher workshops, olympiad training, and education events in Limpopo.",
  path: "/events",
  keywords: [
    "AMESA Limpopo events",
    "mathematics conference Limpopo",
    "teacher workshops Polokwane",
    "maths training Limpopo",
  ],
});

export default async function EventsPage() {
  const events = await getAllEvents();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          itemListJsonLd({
            name: "AMESA Limpopo events",
            path: "/events",
            items: events.map((item) => ({
              name: item.title,
              path: `/events/${item.slug}`,
            })),
          }),
        )}
      />
      <PageHero
        eyebrow="Events"
        title="Conferences, workshops & training"
        description="Discover AMESA Limpopo professional learning opportunities across the province."
      />
      <Section>
        <Container>
          <SectionHeading title="All events" />
          {events.length === 0 ? (
            <EmptyState
              title="No upcoming events listed"
              description="Check back soon for AMESA Limpopo conferences and workshops, or contact the committee."
              actionHref="/contact"
              actionLabel="Contact us"
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event, i) => (
                <FadeIn key={event.id} delay={i * 0.05}>
                  <Link href={`/events/${event.slug}`} className="group block h-full">
                    <Card className="h-full overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
                      <div className="relative aspect-[16/10] bg-slate-100">
                        {event.imageUrl ? (
                          <Image
                            src={event.imageUrl}
                            alt={event.title}
                            fill
                            className="object-cover transition duration-500 group-hover:scale-105"
                            sizes="(max-width:768px) 100vw, 33vw"
                          />
                        ) : null}
                      </div>
                      <div className="p-5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-amesa-accent">
                          {formatDate(event.date)}
                        </p>
                        <h2 className="mt-2 text-xl font-semibold text-amesa-ink group-hover:text-amesa-primary">
                          {event.title}
                        </h2>
                        <p className="mt-2 line-clamp-3 text-sm text-amesa-muted">
                          {event.description}
                        </p>
                        <div className="mt-4 space-y-1 text-sm text-slate-600">
                          {event.time ? (
                            <p className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-amesa-primary" />
                              {event.time}
                            </p>
                          ) : null}
                          {event.venue ? (
                            <p className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-amesa-primary" />
                              {event.venue}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </Card>
                  </Link>
                </FadeIn>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
