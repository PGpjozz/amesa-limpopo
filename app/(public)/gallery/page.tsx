import type { Metadata } from "next";
import { PageHero, Container, Section } from "@/components/ui/section";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { EmptyState } from "@/components/ui/empty-state";
import { getGalleryImages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photo gallery from AMESA Limpopo events, olympiads, and workshops.",
};

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments from across Limpopo"
        description="Browse photos from AMESA Limpopo conferences, olympiads, workshops, and community events."
      />
      <Section>
        <Container>
          {images.length === 0 ? (
            <EmptyState
              title="Gallery coming soon"
              description="Photos from AMESA Limpopo programmes will appear here."
              actionHref="/events"
              actionLabel="View events"
            />
          ) : (
            <GalleryGrid images={images} />
          )}
        </Container>
      </Section>
    </>
  );
}
