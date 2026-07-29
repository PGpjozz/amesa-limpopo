import { Mail, MapPin, Phone } from "lucide-react";
import { Card } from "@/components/ui/section";
import type { OlympiadDistrictCoordinator } from "@prisma/client";

export function OlympiadCoordinatorsList({
  coordinators,
}: {
  coordinators: OlympiadDistrictCoordinator[];
}) {
  if (coordinators.length === 0) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {coordinators.map((coordinator) => (
        <Card key={coordinator.id} className="p-6">
          <h3 className="font-heading text-lg font-semibold text-amesa-ink">{coordinator.name}</h3>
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
        </Card>
      ))}
    </div>
  );
}
