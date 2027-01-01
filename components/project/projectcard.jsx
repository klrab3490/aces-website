import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

import cs_alert from "./img/cs-alert-system.png";
import mobilEASE from "./img/mobilEASE.jpg";

// Add a project: { id, image, name, description, github, website?, app? }
const projects = [
  {
    id: "cs-library-alert-system",
    image: cs_alert,
    name: "CS Library Alert System",
    description:
      "Lets students search the library for the books they need. If a book is currently out, add it to your cart to be notified when it's back. It also reminds you of your book return dates.",
    github: "https://github.com/klrab3490/cs-library-alert-system",
    website: "https://cs-library-alert-system.vercel.app/",
  },
  {
    id: "mobilease",
    image: mobilEASE,
    name: "mobilEASE",
    description:
      "A web-based traffic complaint system that citizens can use to report various traffic and civic issues.",
    github: "https://github.com/vivekkj123/mobilEASE",
    website: "https://mobilease.vercel.app/",
  },
];

const external = { target: "_blank", rel: "noreferrer" };

export default function ProjectCard() {
  return (
    <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <StaggerItem key={p.id}>
          <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-xl">
            <div className="overflow-hidden border-b bg-muted">
              <Image
                src={p.image}
                alt={p.name}
                placeholder="blur"
                className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" render={<a href={p.github} {...external} />} nativeButton={false}>
                  <FaGithub data-icon="inline-start" /> Code
                </Button>
                {p.website && (
                  <Button size="sm" render={<a href={p.website} {...external} />} nativeButton={false}>
                    Live site <ArrowUpRight data-icon="inline-end" />
                  </Button>
                )}
                {p.app && (
                  <Button size="sm" variant="secondary" render={<a href={p.app} {...external} />} nativeButton={false}>
                    <Download data-icon="inline-start" /> App
                  </Button>
                )}
              </div>
            </div>
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
