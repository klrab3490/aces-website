"use client";

import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImageCarousel } from "@/components/image-carousel";

import coding from "./img/coding.jpeg";
import football from "./img/football.jpeg";
import project from "./img/project.jpeg";
import webdev from "./img/webdev.jpeg";

const events = [
  { image: coding, alt: "Mega Coding Challenge poster", caption: "Mega Coding Challenge", register: "https://www.rahulab.live/" },
  { image: football, alt: "Football Tournament poster", caption: "Football Tournament", register: "https://www.rahulab.live/" },
  { image: project, alt: "Computational science for sustainable energy talk poster", caption: "Computational Science Talk", register: "https://www.rahulab.live/" },
  { image: webdev, alt: "Front-end web development workshop poster", caption: "Front-End Workshop", register: "https://www.rahulab.live/" },
];

export default function EventCard() {
  return (
    <ImageCarousel
      slides={events.map((e) => ({
        ...e,
        action: (
          <Button size="sm" variant="secondary" render={<a href={e.register} target="_blank" rel="noreferrer" />} nativeButton={false}>
            Register <ArrowUpRight data-icon="inline-end" />
          </Button>
        ),
      }))}
    />
  );
}
