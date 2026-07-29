import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { Card } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/fade-in";
import type { OlympiadDistrictCoordinator } from "@prisma/client";

function coordinatorInitials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function OlympiadCoordinatorsList({
  coordinators,
}: {
  coordinators: OlympiadDistrictCoordinator[];
}) {
  if (coordinators.length === 0) return null;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {coordinators.map((coordinator, index) => (
        <FadeIn key={coordinator.id} delay={index * 0.05}>
          <Card className="h-full overflow-hidden">
            <div className="relative aspect-[4/5] bg-gradient-to-br from-amesa-secondary to-amesa-accent">
              {coordinator.photoUrl ? (
                <Image
                  src={coordinator.photoUrl}
                  alt={coordinator.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width:768px) 50vw, 33vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-heading text-4xl font-bold text-white/80">
                    {coordinatorInitials(coordinator.name)}
                  </span>
                </div>
              )}
            </div>
            <div className="p-5">
              <h3 className="font-heading text-lg font-semibold text-amesa-ink">
                {coordinator.name}
              </h3>
              <p className="mt-1 flex items-start gap-2 text-sm font-medium text-amesa-accent">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                {coordinator.district}
              </p>
              <div className="mt-4 space-y-2 text-sm">
                {coordinator.phone ? (
                  <a
                    href={`tel:${coordinator.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 text-amesa-ink hover:text-amesa-primary"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-amesa-primary" />
                    {coordinator.phone}
                  </a>
                ) : null}
                {coordinator.email ? (
                  <a
                    href={`mailto:${coordinator.email}`}
                    className="flex items-start gap-2 break-all text-amesa-ink hover:text-amesa-primary"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amesa-primary" />
                    {coordinator.email}
                  </a>
                ) : null}
              </div>
            </div>
          </Card>
        </FadeIn>
      ))}
    </div>
  );
}
