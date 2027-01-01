"use client";

import { ImageCarousel } from "@/components/image-carousel";
import { events } from "@/data/events";
import sahrdaya from "./img/sahrdaya.jpg";

const highlights = [
  { image: sahrdaya, alt: "Sahrdaya College campus", caption: "Sahrdaya College campus" },
  ...events.filter((e) => e.image).map((e) => ({ image: e.image, alt: `${e.title} poster`, caption: e.title })),
];

export default function Gallery() {
  return <ImageCarousel slides={highlights} delay={2500} />;
}
