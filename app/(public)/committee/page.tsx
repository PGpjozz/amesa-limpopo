import type { Metadata } from "next";
import { connection } from "next/server";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { PageHero, Container, Section, Card, SectionHeading } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/fade-in";
import { getCommitteeMembers } from "@/lib/data";
import { committeeJsonLd, createPageMetadata, jsonLdScript } from "@/lib/seo";

// CMS-managed: never serve a build-time snapshot of members.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = createPageMetadata({
  title: "Committee",
  description:
    "Meet the AMESA Limpopo committee guiding mathematics education initiatives, olympiads, and teacher development in Limpopo.",
  path: "/committee",
});

export default async function CommitteePage() {
  await connection();
  const members = await getCommitteeMembers();

  return (
    <>
      {members.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(committeeJsonLd(members))}
        />
      ) : null}
      <PageHero
        eyebrow="Leadership"
        title="Committee members"
        description="Meet the educators guiding AMESA Limpopo programmes and provincial initiatives."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Committee", path: "/committee" },
        ]}
      />
      <Section>
        <Container>
          <SectionHeading
            title="Provincial executive"
            description="Reach out to committee members for programme enquiries and collaboration."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((member, i) => (
              <FadeIn key={member.id} delay={i * 0.05}>
                <Card className="h-full overflow-hidden">
                  <div className="relative aspect-[4/5] bg-gradient-to-br from-amesa-secondary to-amesa-accent">
                    {member.photoUrl ? (
                      <Image
                        src={member.photoUrl}
                        alt={member.name}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width:768px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-heading text-4xl font-bold text-white/80">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join("")}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-amesa-ink">{member.name}</h3>
                    <p className="text-sm font-medium text-amesa-accent">{member.position}</p>
                    {member.bio ? (
                      <p className="mt-3 text-sm leading-relaxed text-amesa-muted">{member.bio}</p>
                    ) : null}
                    <div className="mt-4 space-y-2 text-sm">
                      {member.email ? (
                        <a
                          href={`mailto:${member.email}`}
                          className="flex items-center gap-2 text-amesa-ink hover:text-amesa-primary"
                        >
                          <Mail className="h-4 w-4" />
                          {member.email}
                        </a>
                      ) : null}
                      {member.phone ? (
                        <a
                          href={`tel:${member.phone}`}
                          className="flex items-center gap-2 text-amesa-ink hover:text-amesa-primary"
                        >
                          <Phone className="h-4 w-4" />
                          {member.phone}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
