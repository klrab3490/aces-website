"use client";

import { ImageCarousel } from "@/components/image-carousel";
import sahrdaya from "./img/sahrdaya.jpg";

export default function Gallery({ events }) {
  const highlights = [
    { image: sahrdaya, alt: "Sahrdaya College campus", caption: "Sahrdaya College campus" },
    ...events
      .filter((e) => e.image)
      .map((e) => ({ image: e.image, alt: `${e.title} poster`, caption: e.title })),
  ];

  return <ImageCarousel slides={highlights} delay={2500} />;
}
