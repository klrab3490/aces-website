"use client";

import { ImageCarousel } from "@/components/image-carousel";
import { events } from "@/data/events";

// Poster carousel of the events that have artwork.
export default function EventCard() {
  return (
    <ImageCarousel
      slides={events
        .filter((e) => e.image)
        .map((e) => ({
          image: e.image,
          alt: `${e.title} poster`,
          caption: e.title,
          action: <span className="shrink-0 text-xs text-muted-foreground">{e.dateLabel}</span>,
        }))}
    />
  );
}
