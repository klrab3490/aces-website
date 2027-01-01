"use client";

import { ImageCarousel } from "@/components/image-carousel";
import sahrdaya from "./img/sahrdaya.jpg";

const highlights = Array.from({ length: 6 }, (_, i) => ({
  image: sahrdaya,
  alt: `Event highlight ${i + 1}`,
}));

export default function Gallery() {
  return <ImageCarousel slides={highlights} delay={2500} />;
}
