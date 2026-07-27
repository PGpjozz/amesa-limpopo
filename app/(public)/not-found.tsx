import Link from "next/link";
import { Container } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { createNotFoundMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = createNotFoundMetadata();

export default function PublicNotFound() {
  return (
    <main className="flex flex-1 items-center bg-math-grid py-20">
      <Container className="text-center">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-amesa-accent">404</p>
        <h1 className="mt-3 font-heading text-4xl font-bold text-amesa-ink">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-amesa-muted">
          The page you are looking for may have moved or no longer exists. Try the homepage or
          contact AMESA Limpopo for help.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={cn(buttonVariants({ variant: "primary" }))}>
            Go to homepage
          </Link>
          <Link href="/contact" className={cn(buttonVariants({ variant: "outline" }))}>
            Contact us
          </Link>
        </div>
      </Container>
    </main>
  );
}
