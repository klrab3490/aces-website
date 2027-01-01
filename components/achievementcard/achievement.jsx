"use client";

import { ImageCarousel } from "@/components/image-carousel";

import coding from "./img/coding.jpeg";
import project from "./img/project.jpeg";
import webdev from "./img/webdev.jpeg";

const achievements = [
  { image: coding, alt: "Achievement", caption: "ACES congratulates Robin Francis" },
  { image: project, alt: "Achievement" },
  { image: webdev, alt: "Achievement" },
];

export default function AchievementCard() {
  return <ImageCarousel slides={achievements} delay={3500} />;
}
