import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Container, Section, Card } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { getEventBySlug, getAllEvents } from "@/lib/data";
import { formatDate, cn } from "@/lib/utils";
import { createPageMetadata, eventJsonLd, jsonLdScript } from "@/lib/seo";
import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event" };

  return createPageMetadata({
    title: event.title,
    description: event.description.slice(0, 160),
    path: `/events/${event.slug}`,
    image: event.imageUrl || undefined,
    imageAlt: event.title,
  });
}

export async function generateStaticParams() {
  const events = await getAllEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: event.title, path: `/events/${event.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          eventJsonLd({
            title: event.title,
            description: event.description,
            path: `/events/${event.slug}`,
            date: event.date,
            time: event.time,
            venue: event.venue,
            image: event.imageUrl,
          }),
        )}
      />
      <PageHero title={event.title} description={formatDate(event.date)} />
      <Section>
        <Container className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            {event.imageUrl ? (
              <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src={event.imageUrl}
                  alt={event.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 60vw"
                  priority
                />
              </div>
            ) : null}
            <div className="prose-amesa">
              <p>{event.description}</p>
            </div>
          </div>
          <Card className="h-fit space-y-4 p-6">
            <h2 className="text-lg font-semibold text-amesa-ink">Event details</h2>
            <p className="flex items-start gap-2 text-sm text-slate-700">
              <Calendar className="mt-0.5 h-4 w-4 text-amesa-primary" />
              {formatDate(event.date)}
            </p>
            {event.time ? (
              <p className="flex items-start gap-2 text-sm text-slate-700">
                <Clock className="mt-0.5 h-4 w-4 text-amesa-primary" />
                {event.time}
              </p>
            ) : null}
            {event.venue ? (
              <p className="flex items-start gap-2 text-sm text-slate-700">
                <MapPin className="mt-0.5 h-4 w-4 text-amesa-primary" />
                {event.venue}
              </p>
            ) : null}
            {event.registrationLink ? (
              <Link
                href={event.registrationLink}
                className={cn(buttonVariants({ variant: "primary" }), "w-full")}
                target={event.registrationLink.startsWith("http") ? "_blank" : undefined}
                rel={
                  event.registrationLink.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                Register
                <ExternalLink className="h-4 w-4" />
              </Link>
            ) : null}
            <Link href="/events" className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
              Back to events
            </Link>
          </Card>
        </Container>
      </Section>
    </>
  );
}
