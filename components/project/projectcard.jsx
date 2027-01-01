import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GeneratedCover } from "@/components/generated-cover";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

const external = { target: "_blank", rel: "noreferrer" };

export default function ProjectCard({ projects: allProjects, limit }) {
  const projects = limit ? allProjects.slice(0, limit) : allProjects;

  return (
    <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <StaggerItem key={p.id}>
          <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-xl">
            <div className="aspect-video overflow-hidden border-b bg-muted">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={p.name}
                  placeholder={typeof p.image === "object" ? "blur" : "empty"}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                />
              ) : (
                <GeneratedCover
                  seed={p.id}
                  icon={p.icon}
                  className="size-full transition-transform duration-500 group-hover:scale-105"
                />
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-semibold">{p.name}</h3>
              {p.tags && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
              )}
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              {(p.github || p.website || p.app) && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.github && (
                    <Button
                      variant="outline"
                      size="sm"
                      render={<a href={p.github} {...external} />}
                      nativeButton={false}
                    >
                      <FaGithub data-icon="inline-start" /> Code
                    </Button>
                  )}
                  {p.website && (
                    <Button size="sm" render={<a href={p.website} {...external} />} nativeButton={false}>
                      Live site <ArrowUpRight data-icon="inline-end" />
                    </Button>
                  )}
                  {p.app && (
                    <Button
                      size="sm"
                      variant="secondary"
                      render={<a href={p.app} {...external} />}
                      nativeButton={false}
                    >
                      <Download data-icon="inline-start" /> App
                    </Button>
                  )}
                </div>
              )}
            </div>
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
