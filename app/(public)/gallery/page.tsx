import type { Metadata } from "next";
import { PageHero, Container, Section } from "@/components/ui/section";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { EmptyState } from "@/components/ui/empty-state";
import { getGalleryImages } from "@/lib/data";
import { createPageMetadata, imageGalleryJsonLd, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Gallery",
  description:
    "Photo gallery from AMESA Limpopo events, olympiads, workshops, and mathematics education programmes in Limpopo.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <>
      {images.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(
            imageGalleryJsonLd({
              name: "AMESA Limpopo gallery",
              path: "/gallery",
              images: images.map((image) => ({
                title: image.title,
                url: image.imageUrl,
              })),
            }),
          )}
        />
      ) : null}
      <PageHero
        eyebrow="Gallery"
        title="Moments from across Limpopo"
        description="Browse photos from AMESA Limpopo conferences, olympiads, workshops, and community events."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ]}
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
