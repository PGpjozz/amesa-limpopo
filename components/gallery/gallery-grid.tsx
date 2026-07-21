"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import type { GalleryCategory, GalleryImage } from "@prisma/client";
import { cn } from "@/lib/utils";

const labels: Record<GalleryCategory | "ALL", string> = {
  ALL: "All",
  EVENTS: "Events",
  OLYMPIADS: "Olympiads",
  WORKSHOPS: "Workshops",
  CONFERENCES: "Conferences",
  GENERAL: "General",
};

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState<GalleryCategory | "ALL">("ALL");
  const [active, setActive] = useState<GalleryImage | null>(null);

  const filtered = useMemo(
    () => (filter === "ALL" ? images : images.filter((img) => img.category === filter)),
    [filter, images],
  );

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {(Object.keys(labels) as Array<GalleryCategory | "ALL">).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-medium transition",
              filter === key
                ? "bg-amesa-primary text-white"
                : "bg-white text-slate-600 ring-1 ring-amesa-border hover:text-amesa-primary",
            )}
          >
            {labels[key]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {filtered.map((image) => (
          <button
            key={image.id}
            type="button"
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amesa-primary"
            onClick={() => setActive(image)}
            aria-label={`Open ${image.title}`}
          >
            <Image
              src={image.imageUrl}
              alt={image.title}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width:768px) 50vw, 33vw"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">
              {image.title}
            </span>
          </button>
        ))}
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Close lightbox"
            onClick={() => setActive(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="relative max-h-[85vh] w-full max-w-5xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={active.imageUrl}
                alt={active.title}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <p className="bg-amesa-secondary px-4 py-3 text-sm text-white">{active.title}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
