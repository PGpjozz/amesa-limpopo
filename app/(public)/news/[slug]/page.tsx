import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Container, Section } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { getNewsBySlug, getAllNews } from "@/lib/data";
import { formatDate, cn } from "@/lib/utils";
import {
  articleJsonLd,
  createPageMetadata,
  jsonLdScript,
} from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) return { title: "News" };

  const description = article.excerpt ?? article.body.slice(0, 160);

  return createPageMetadata({
    title: article.title,
    description,
    path: `/news/${article.slug}`,
    image: article.imageUrl || undefined,
    imageAlt: article.title,
    type: "article",
    publishedTime: article.publishedAt?.toISOString(),
    modifiedTime: article.updatedAt?.toISOString(),
    authors: [article.author || "AMESA Limpopo"],
  });
}

export async function generateStaticParams() {
  const news = await getAllNews();
  return news.map((item) => ({ slug: item.slug }));
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) notFound();

  const description = article.excerpt ?? article.body.slice(0, 160);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "News", path: "/news" },
          { name: article.title, path: `/news/${article.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          articleJsonLd({
            title: article.title,
            description,
            path: `/news/${article.slug}`,
            image: article.imageUrl,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
            author: article.author,
          }),
        )}
      />
      <PageHero
        title={article.title}
        description={`${article.publishedAt ? formatDate(article.publishedAt) : ""} · ${article.author}`}
      />
      <Section>
        <Container className="max-w-3xl">
          {article.imageUrl ? (
            <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl">
              <Image
                src={article.imageUrl}
                alt={article.title}
                fill
                className="object-cover"
                sizes="(max-width:768px) 100vw, 768px"
                priority
              />
            </div>
          ) : null}
          <article className="prose-amesa whitespace-pre-line">{article.body}</article>
          <Link href="/news" className={cn(buttonVariants({ variant: "outline" }), "mt-10")}>
            Back to news
          </Link>
        </Container>
      </Section>
    </>
  );
}
