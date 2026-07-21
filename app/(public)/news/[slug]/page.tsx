import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Container, Section } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { getNewsBySlug, getAllNews } from "@/lib/data";
import { formatDate, cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) return { title: "News" };
  return {
    title: article.title,
    description: article.excerpt ?? article.body.slice(0, 160),
  };
}

export async function generateStaticParams() {
  const news = await getAllNews();
  return news.map((item) => ({ slug: item.slug }));
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) notFound();

  return (
    <>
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
