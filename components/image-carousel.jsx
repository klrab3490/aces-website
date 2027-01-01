"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

/**
 * Coverflow carousel of image cards.
 * slides: [{ image, alt, caption?, action?: ReactNode }]
 */
export function ImageCarousel({ slides, delay = 3000 }) {
  return (
    <Swiper
      effect="coverflow"
      grabCursor
      centeredSlides
      slidesPerView="auto"
      loop={slides.length >= 6}
      initialSlide={slides.length >= 6 ? 0 : Math.floor(slides.length / 2)}
      autoplay={{ delay, disableOnInteraction: false, pauseOnMouseEnter: true }}
      coverflowEffect={{ rotate: 0, stretch: 0, depth: 140, modifier: 1.2, slideShadows: false }}
      pagination={{ clickable: true }}
      modules={[EffectCoverflow, Autoplay, Pagination]}
      className="w-full"
    >
      {slides.map((slide, i) => (
        <SwiperSlide key={i} className="!w-[280px] sm:!w-[360px]">
          <figure className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <Image
              src={slide.image}
              alt={slide.alt}
              className="aspect-square w-full object-cover"
              sizes="(min-width: 640px) 360px, 280px"
              placeholder={typeof slide.image === "object" ? "blur" : "empty"}
            />
            {(slide.caption || slide.action) && (
              <figcaption className="flex items-center justify-between gap-3 p-4">
                {slide.caption && <span className="text-sm font-medium">{slide.caption}</span>}
                {slide.action}
              </figcaption>
            )}
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
