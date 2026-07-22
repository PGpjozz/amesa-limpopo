import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { PageHero, Container, Section, Card, SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/fade-in";
import { EmptyState } from "@/components/ui/empty-state";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { getAllNews } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { itemListJsonLd, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "News",
  description:
    "Latest AMESA Limpopo news on mathematics olympiads, teacher workshops, circulars, and education programmes across Limpopo Province.",
  path: "/news",
  keywords: [
    "AMESA Limpopo news",
    "Limpopo mathematics news",
    "maths olympiad announcements",
    "teacher workshop news Limpopo",
  ],
});

export default async function NewsPage() {
  const news = await getAllNews();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "News", path: "/news" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          itemListJsonLd({
            name: "AMESA Limpopo news",
            path: "/news",
            items: news.map((item) => ({
              name: item.title,
              path: `/news/${item.slug}`,
            })),
          }),
        )}
      />
      <PageHero
        eyebrow="News"
        title="Announcements & updates"
        description="Stories, circular highlights, and programme news from AMESA Limpopo."
      />
      <Section>
        <Container>
          <SectionHeading title="Latest articles" />
          {news.length === 0 ? (
            <EmptyState
              title="No news yet"
              description="AMESA Limpopo announcements will appear here once published."
              actionHref="/contact"
              actionLabel="Contact us"
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {news.map((item, i) => (
                <FadeIn key={item.id} delay={i * 0.05}>
                  <Link href={`/news/${item.slug}`} className="group block h-full">
                    <Card className="h-full overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
                      <div className="relative aspect-[16/10] bg-slate-100">
                        {item.imageUrl ? (
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            className="object-cover transition duration-500 group-hover:scale-105"
                            sizes="(max-width:768px) 100vw, 33vw"
                          />
                        ) : null}
                      </div>
                      <div className="p-5">
                        <p className="text-xs text-amesa-accent">
                          {item.publishedAt ? formatDate(item.publishedAt) : ""} · {item.author}
                        </p>
                        <h2 className="mt-2 text-xl font-semibold text-amesa-ink group-hover:text-amesa-primary">
                          {item.title}
                        </h2>
                        <p className="mt-2 line-clamp-3 text-sm text-amesa-muted">{item.excerpt}</p>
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
